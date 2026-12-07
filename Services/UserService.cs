using IdentityDemoAPp.Data;
using IdentityDemoAPp.Models;

namespace IdentityDemoAPp.Services
{
    public interface IUserService
    {
        List<User> GetAllUsers();
        User GetUserByUsername(string username);
        User GetUserByEmail(string email);
        User GetUserByUsernameOrEmail(string usernameOrEmail);
        User GetUserById(int id);
        bool UserExists(string username);
        bool EmailExists(string email);
        void AddUser(User user);
        void UpdateUser(User user);
    }

    public class UserService : IUserService
    {
        private readonly ApplicationDbContext _context;

        public UserService(ApplicationDbContext context)
        {
            _context = context;
        }

        public List<User> GetAllUsers()
        {
            return _context.Users.ToList();
        }

        public User GetUserByUsername(string username)
        {
            return _context.Users.FirstOrDefault(u => u.Username.ToLower() == username.ToLower());
        }

        public User GetUserByEmail(string email)
        {
            return _context.Users.FirstOrDefault(u => u.Email.ToLower() == email.ToLower());
        }

        public User GetUserByUsernameOrEmail(string usernameOrEmail)
        {
            if (string.IsNullOrEmpty(usernameOrEmail))
                return null;

            return _context.Users.FirstOrDefault(u =>
                u.Username.ToLower() == usernameOrEmail.ToLower() ||
                u.Email.ToLower() == usernameOrEmail.ToLower());
        }

        public User GetUserById(int id)
        {
            return _context.Users.FirstOrDefault(u => u.Id == id);
        }

        public bool UserExists(string username)
        {
            return _context.Users.Any(u => u.Username.ToLower() == username.ToLower());
        }

        public bool EmailExists(string email)
        {
            return _context.Users.Any(u => u.Email.ToLower() == email.ToLower());
        }

        public void AddUser(User user)
        {
            user.CreatedAt = DateTime.UtcNow;
            _context.Users.Add(user);
            _context.SaveChanges();
        }

        public void UpdateUser(User user)
        {
            var existingUser = _context.Users.FirstOrDefault(u => u.Id == user.Id);
            if (existingUser != null)
            {
                existingUser.LastLoginAt = user.LastLoginAt;
                existingUser.FullName = user.FullName;
                existingUser.IsActive = user.IsActive;
                _context.SaveChanges();
            }
        }

        public bool VerifyPassword(string password, string hash)
        {
            return BCrypt.Net.BCrypt.Verify(password, hash);
        }
    }
}
