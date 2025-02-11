using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using System.ComponentModel.DataAnnotations;
using System.Security.Claims;

namespace backend.Attributes
{
    [AttributeUsage(AttributeTargets.Method, Inherited = true, AllowMultiple = true)]
    public class RequiredAccessAttribute([Range(1, 5)] int requiredAccessLevel) : ActionFilterAttribute
    {
        public int RequiredAccessLevel { get; set; } = requiredAccessLevel;

        public override void OnActionExecuting(ActionExecutingContext context)
        {
            var user = context.HttpContext.User;

            if (!user.Identity?.IsAuthenticated ?? false)
            {
                context.Result = new UnauthorizedResult();
                return;
            }

            var hasAccess = GetAccessLevel(user) >= RequiredAccessLevel;

            if(!hasAccess)
            {
                context.Result = new ForbidResult();
            }
        }

        public static int GetAccessLevel(ClaimsPrincipal user)
        {
            var claim = user.Claims.FirstOrDefault(claim => claim.Type == "access_level");
            if (claim != null && int.TryParse(claim.Value, out int accessLevel))
            {
                return accessLevel;
            }
            return 0;
        }
    }
}
