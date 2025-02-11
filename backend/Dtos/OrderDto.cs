namespace backend.Dtos
{
    public class OrderDto
    {
        public required int UserId { get; set; }
        public required bool IsValid { get; set; }
    }
}
