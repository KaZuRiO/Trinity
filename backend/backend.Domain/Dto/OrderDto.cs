namespace backend.Domain.Dto
{
    public class OrderDto
    {
        public required int UserId { get; set; }
        public required bool IsValid { get; set; }
    }
}