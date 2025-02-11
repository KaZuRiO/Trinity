using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class Role
    {
        public int Id { get; set; }
        public required string Libelle { get; set; }

        [Range(1,5)]
        public required int AccessLevel { get; set; }

        public List<User> Users { get; set; } = new List<User>();
    }
}
