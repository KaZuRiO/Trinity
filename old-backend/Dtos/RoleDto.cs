using System.ComponentModel.DataAnnotations;

namespace backend.Dtos
{
    public class RoleDto
    {
        public required string Libelle { get; set; }

        [Range(1, 5)]
        public required int AccessLevel { get; set; }
    }
}
