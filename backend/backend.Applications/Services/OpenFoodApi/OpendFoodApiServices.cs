using Newtonsoft.Json;
using backend.Domain.Dto;
using System.Net.Http;
using backend.Domain.Dto.OpenFoodApi;

namespace backend.Services
{

    public interface IOpenFood
    {
        Task<OpenFoodDto?> GetProductInfo(string barcode);
        Task<OpenFoodSearchDto?> GetByName(string name);
    }

    public class OpenFood : IOpenFood
    {
        private const string BaseUrl = "https://world.openfoodfacts.net/api/v2/";
        private readonly HttpClient _httpClient;

        public OpenFood()
        {
            _httpClient = new HttpClient { BaseAddress = new Uri(BaseUrl) };
        }

        private async Task<T?> MakeRequest<T>(string endpoint)
        {
            try
            {
                var response = await _httpClient.GetAsync(endpoint);

                if (response.IsSuccessStatusCode)
                {
                    var content = await response.Content.ReadAsStringAsync();

                    if (!string.IsNullOrWhiteSpace(content))
                    {
                        return JsonConvert.DeserializeObject<T>(content);
                    }
                }
                else
                {
                    Console.WriteLine($"Erreur API : {response.StatusCode} - {response.ReasonPhrase}");
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Erreur lors de l'appel API : {ex.Message}");
            }

            return default;
        }

        public async Task<OpenFoodDto?> GetProductInfo(string barcode)
        {
            if (string.IsNullOrWhiteSpace(barcode))
            {
                Console.WriteLine("Le code-barres est vide ou nul.");
                return null;
            }

            var endpoint = $"product/{barcode}.json?fields=product_name,quantity,brands,categories,image_thumb_url";
            return await MakeRequest<OpenFoodDto>(endpoint);
        }

        public async Task<OpenFoodSearchDto?> GetByName(string name)
        {
            if (string.IsNullOrWhiteSpace(name))
            {
                Console.WriteLine("Le nom du produit est vide ou nul.");
                return null;
            }

            var endpoint = $"search?brands_tags={name}&countries_tags_en=fr&fields=product_name%2Cquantity%2Cbrands%2Ccategories%2Cimage_thumb_url%2Ccode&page_size=1";
            return await MakeRequest<OpenFoodSearchDto>(endpoint);
        }
    }
}
