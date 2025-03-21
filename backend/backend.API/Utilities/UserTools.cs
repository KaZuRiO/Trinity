using System.Security.Claims;

namespace backend.API.Utilities
{
  public static class UserTools
  {
    public static int GetUserLoggedId(ClaimsPrincipal user)
    {
      return int.TryParse(user.FindFirstValue(ClaimTypes.NameIdentifier), out int id) ? id : -1;
    }
  }
}
