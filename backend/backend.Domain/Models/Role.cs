using backend.Domain.Base;
using System.ComponentModel.DataAnnotations;


namespace backend.Domain.Models
{
    public class Role : BaseEntity
    {
        public required string Libelle { get; set; }

        [Range(1, 5)]
        public required int AccessLevel { get; set; }

        public List<User> Users { get; set; } = new List<User>();
    }
}