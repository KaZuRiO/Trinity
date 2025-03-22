using Microsoft.AspNetCore.Mvc;
using PaypalServerSdk.Standard;
using PaypalServerSdk.Standard.Authentication;
using PaypalServerSdk.Standard.Controllers;
using PaypalServerSdk.Standard.Http.Response;
using PaypalServerSdk.Standard.Models;
using Microsoft.AspNetCore.Authorization;
using backend.Domain.Models;
using backend.Applications.Service;
using backend.API.Utilities;
using IConfiguration = Microsoft.Extensions.Configuration.IConfiguration;

namespace backend.API.Controllers
{
  [ApiController]
  [Route("[controller]")]
  public class CheckoutController : Controller
  {
    private readonly PaypalServerSdk.Standard.Controllers.OrdersController _ordersController;
    private readonly PaymentsController _paymentsController;
    private readonly IInvoiceService _invoiceService;
    private readonly IOrderService _orderService;
    private readonly IUserService _userService;
    private IConfiguration _configuration { get; }
    private string _paypalClientId
    {
      get { return System.Environment.GetEnvironmentVariable("PAYPAL_CLIENT_ID"); }
    }
    private string _paypalClientSecret
    {
      get { return System.Environment.GetEnvironmentVariable("PAYPAL_CLIENT_SECRET"); }
    }

    private readonly ILogger<CheckoutController> _logger;

    public CheckoutController(IConfiguration configuration, ILogger<CheckoutController> logger, IInvoiceService invoiceService, IOrderService orderService, IUserService userService)
    {
      _configuration = configuration;
      _logger = logger;

      // Initialize the PayPal SDK client
      PaypalServerSdkClient client = new PaypalServerSdkClient.Builder()
          .Environment(PaypalServerSdk.Standard.Environment.Sandbox)
          .ClientCredentialsAuth(
              new ClientCredentialsAuthModel.Builder(_paypalClientId, _paypalClientSecret).Build()
          )
          .LoggingConfig(config =>
              config
                  .LogLevel(LogLevel.Information)
                  .RequestConfig(reqConfig => reqConfig.Body(true))
                  .ResponseConfig(respConfig => respConfig.Headers(true))
          )
          .Build();
      _invoiceService = invoiceService;
      _orderService = orderService;
      _userService = userService;
      _ordersController = client.OrdersController;
      _paymentsController = client.PaymentsController;
    }

    [HttpPost("orders")]
    [Authorize]
    public async Task<IActionResult> CreateOrder()
    {
      try
      {
        var id = UserTools.GetUserLoggedId(User);
        var user = await _userService.GetById(id);
        if (user == null)
        {
          return NotFound("User not found");
        }
        var cart = await _orderService.GetOnceAsync(o => o.User.Id == id && o.IsValid && o.ValidateAt == null);
        Console.WriteLine(cart?.Id);
        if (cart == null)
        {
          return NotFound("Cart was not found");
        }
        var invoices = await _invoiceService.GetAllAsync(i => i.Order.Id == cart.Id, "Product,Order");
        Console.WriteLine(invoices.Any().ToString(), invoices.Count());
        var result = await _CreateOrder(cart.Id, invoices);
        return StatusCode((int)result.StatusCode, result.Data);
      }
      catch (Exception ex)
      {
        Console.Error.WriteLine("Failed to create order:", ex.Message);
        return StatusCode(500, new { error = "Failed to create order." });
      }
    }

    private async Task<dynamic> _CreateOrder(int orderID, List<Invoice> products)
    {
      CheckoutPaymentIntent intent = (CheckoutPaymentIntent)
          Enum.Parse(typeof(CheckoutPaymentIntent), "CAPTURE", true);



      var purchases = new List<PurchaseUnitRequest>
      {
        new PurchaseUnitRequest
        {
          InvoiceId = orderID.ToString(),
          Amount = new AmountWithBreakdown {
            CurrencyCode = "EUR",
            MValue = products.Sum(p => double.Round((p.Product.Price * p.Quantity)/100, 2)).ToString()
          }
        }
      };
      OrdersCreateInput ordersCreateInput = new OrdersCreateInput
      {
        Body = new OrderRequest
        {
          Intent = intent,
          PurchaseUnits = purchases,
          PaymentSource = new PaymentSource
          {
            Paypal = new PaypalWallet
            {
              ExperienceContext = new PaypalWalletExperienceContext
              {
                ReturnUrl = "http://labcorentin.ddns.net:8888/checkout/success"
              }
            }
          }
        },
      };

      ApiResponse<PaypalServerSdk.Standard.Models.Order> result = await _ordersController.OrdersCreateAsync(ordersCreateInput);
      return result;
    }

    [HttpPost("orders/{orderID}/capture")]
    public async Task<IActionResult> CaptureOrder(string orderID)
    {
      try
      {
        var result = await _CaptureOrder(orderID);
        var id = UserTools.GetUserLoggedId(User);
        var user = await _userService.GetById(id);
        if (user == null)
        {
          return NotFound("User not found");
        }
        var cart = await _orderService.GetOnceAsync(o => o.User.Id == id && o.IsValid && o.ValidateAt == null);
        if (cart == null)
        {
          return NotFound("Cart not found");
        }
        cart.ValidateAt = DateTime.UtcNow;
        await _orderService.UpdateAsync(cart.Id, cart);
        return StatusCode((int)result.StatusCode, result.Data);
      }
      catch (Exception ex)
      {
        Console.Error.WriteLine("Failed to capture order:", ex);
        return StatusCode(500, new { error = "Failed to capture order." });
      }
    }

    private async Task<dynamic> _CaptureOrder(string orderID)
    {
      OrdersCaptureInput ordersCaptureInput = new OrdersCaptureInput { Id = orderID, };

      ApiResponse<PaypalServerSdk.Standard.Models.Order> result = await _ordersController.OrdersCaptureAsync(ordersCaptureInput);

      return result;
    }

    [HttpGet("success")]
    public IActionResult Success()
    {
      Console.WriteLine("hey");
      return Ok(new { message = "Payment successful." });
    }
  }

}


