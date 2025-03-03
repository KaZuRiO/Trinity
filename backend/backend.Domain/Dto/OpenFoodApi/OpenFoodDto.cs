using Newtonsoft.Json;

namespace backend.Domain.Dto.OpenFoodApi
{
    public class NutriscoreData
    {
        [JsonProperty("energy")]
        public int? Energy;

        [JsonProperty("energy_points")]
        public int? EnergyPoints;

        [JsonProperty("energy_value")]
        public int? EnergyValue;

        [JsonProperty("fiber")]
        public int? Fiber;

        [JsonProperty("fiber_points")]
        public int? FiberPoints;

        [JsonProperty("fiber_value")]
        public int? FiberValue;

        [JsonProperty("fruits_vegetables_nuts_colza_walnut_olive_oils")]
        public int? FruitsVegetablesNutsColzaWalnutOliveOils;

        [JsonProperty("fruits_vegetables_nuts_colza_walnut_olive_oils_points")]
        public int? FruitsVegetablesNutsColzaWalnutOliveOilsPoints;

        [JsonProperty("fruits_vegetables_nuts_colza_walnut_olive_oils_value")]
        public int? FruitsVegetablesNutsColzaWalnutOliveOilsValue;

        [JsonProperty("grade")]
        public string? Grade;

        [JsonProperty("is_beverage")]
        public int? IsBeverage;

        [JsonProperty("is_cheese")]
        public int? IsCheese;

        [JsonProperty("is_fat")]
        public int? IsFat;

        [JsonProperty("is_water")]
        public int? IsWater;

        [JsonProperty("negative_points")]
        public int? NegativePoints;

        [JsonProperty("positive_points")]
        public int? PositivePoints;

        [JsonProperty("proteins")]
        public double? Proteins;

        [JsonProperty("proteins_points")]
        public int? ProteinsPoints;

        [JsonProperty("proteins_value")]
        public double? ProteinsValue;

        [JsonProperty("saturated_fat")]
        public double? SaturatedFat;

        [JsonProperty("saturated_fat_points")]
        public int? SaturatedFatPoints;

        [JsonProperty("saturated_fat_value")]
        public double? SaturatedFatValue;

        [JsonProperty("score")]
        public int? Score;

        [JsonProperty("sodium")]
        public double? Sodium;

        [JsonProperty("sodium_points")]
        public int? SodiumPoints;

        [JsonProperty("sodium_value")]
        public double? SodiumValue;

        [JsonProperty("sugars")]
        public double? Sugars;

        [JsonProperty("sugars_points")]
        public int? SugarsPoints;

        [JsonProperty("sugars_value")]
        public double? SugarsValue;
    }

    public class Product
    {
        [JsonProperty("brands")]
        public string? Brands;

        [JsonProperty("categories")]
        public string? Categories;

        [JsonProperty("food_groups")]
        public string? FoodGroups;

        [JsonProperty("image_thumb_url")]
        public string? ImageThumbUrl;

        [JsonProperty("nutriscore_data")]
        public NutriscoreData? NutriscoreData;

        [JsonProperty("product_name")]
        public string? ProductName;

        [JsonProperty("quantity")]
        public string? Quantity;

        [JsonProperty("code")]
        public string? Code { get; set; }
    }

    public class OpenFoodDto
    {
        [JsonProperty("code")]
        public string? Code;

        [JsonProperty("product")]
        public Product? Product;

        [JsonProperty("status")]
        public int? Status;

        [JsonProperty("status_verbose")]
        public string? StatusVerbose;
    }

    public class OpenFoodSearchDto
    {
        [JsonProperty("count")]
        public int? Count { get; set; }

        [JsonProperty("page")]
        public int? Page { get; set; }

        [JsonProperty("page_count")]
        public int? PageCount { get; set; }

        [JsonProperty("page_size")]
        public int? PageSize { get; set; }

        [JsonProperty("products")]
        public required List<Product> Products { get; set; }

        [JsonProperty("skip")]
        public int? Skip { get; set; }
    }
}