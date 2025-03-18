namespace backend.Domain.Dto
{
    public class UserDto
    {
        public string? FirstName { get; set; }
        public string? LastName { get; set; }
        public string? Email { get; set; }
        public string? PhoneNumber { get; set; }
        public bool? IsActive { get; set; }
        public string? Adress { get; set; }
        public string? Zipcode { get; set; }
        public string? Country { get; set; }
        public int? RoleId { get; set; }

        public string? City { get; set; }

    }

    public class LoginDto
    {
        public required string Email { get; set; }
        public required string Password { get; set; }
    }

    public class RegisterDto
    {
        public required string FirstName { get; set; }
        public required string LastName { get; set; }
        public required string Email { get; set; }
        public required string Password { get; set; }
        public required string PhoneNumber { get; set; }
        public required int RoleId { get; set; }

        public string? Adress { get; set; }
        public string? Zipcode { get; set; }
        public string? Country { get; set; }

        public string? City { get; set; }

    }
}