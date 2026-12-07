using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;

namespace IdentityDemoAPp.Filters
{
    public class AuthenticationFilter : ActionFilterAttribute
    {
        public override void OnActionExecuting(ActionExecutingContext context)
        {
            var userId = context.HttpContext.Session.GetString("UserId");
            var controllerName = context.RouteData.Values["controller"]?.ToString();
            var actionName = context.RouteData.Values["action"]?.ToString();

            // If user is logged in and trying to access login/register, redirect to home
            if (!string.IsNullOrEmpty(userId) && controllerName == "Account")
            {
                if (actionName == "Login" || actionName == "Register")
                {
                    context.Result = new RedirectToActionResult("Index", "Home", null);
                    return;
                }
            }

            // If user is not logged in and trying to access profile, redirect to login
            if (string.IsNullOrEmpty(userId) && controllerName == "Account" && actionName == "Profile")
            {
                context.Result = new RedirectToActionResult("Login", "Account", null);
                return;
            }

            base.OnActionExecuting(context);
        }
    }
}
