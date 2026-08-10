
const DISPOSABLE_DOMAINS = new Set([
  "tempmail.com", "temp-mail.org", "tempmailo.com", "tempmail.net",
  "10minutemail.com", "10mail.org", "mailinator.com", "guerrillamail.com",
  "dispostable.com", "trashmail.com", "trashmail.net", "yopmail.com",
  "throwawaymail.com", "getnada.com", "sharklasers.com", "maildrop.cc",
  "inboxalias.com", "crazymailing.com", "fakemailgenerator.com", "mytemp.email",
  "generator.email", "0815.ru", "dayrep.com", "einrot.com", "fleckens.hu",
  "gustr.com", "jourrapide.com", "rhyta.com", "superrito.com", "teleworm.us",
  "armyspy.com", "cuvox.de", "zohomail.top", "burnermail.io", "mohmal.com",
  "emailondrop.com", "mailnesia.com", "fakeinbox.com", "tempmailaddress.com",
  "tmpmail.org", "tmpmail.net", "spamgourmet.com", "nada.ltd", "my10minutemail.com",
  "disposable.com", "trashmail.org", "fake.net", "mailcatch.com", "emailnesia.com"
]);

const DUMMY_DOMAINS = new Set([
  "example.com", "example.org", "example.net",
  "test.com", "test.org", "test.net", "test.in",
  "dummy.com", "dummy.org", "dummy.in",
  "fake.com", "fake.org", "fake.in",
  "foo.com", "bar.com", "asdf.com",
  "invalid.com", "localhost.com", "domain.com",
  "user.com", "sample.com", "temp.com", "none.com", "noemail.com"
]);

const DUMMY_USERNAMES = new Set([
  "test", "testing", "tester", "dummy", "fake", "faker",
  "asdf", "asdfgh", "qwerty", "12345", "123456", "12345678",
  "abc", "abcd", "xyz", "user", "username", "admin", "administrator",
  "noemail", "notreal", "sample", "temp", "foo", "bar",
  "aaaaa", "qqqqq", "xxxxx", "zzzzz", "11111"
]);

export function validateRealEmail(emailInput) {
  if (!emailInput || typeof emailInput !== "string") {
    return {
      isValid: false,
      error: "Email address is required."
    };
  }

  const email = emailInput.trim().toLowerCase();

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(email)) {
    return {
      isValid: false,
      error: "Please enter a valid email format (e.g., name@gmail.com or officer@ndrf.gov.in)."
    };
  }

  const [username, domain] = email.split("@");

  if (!username || !domain) {
    return {
      isValid: false,
      error: "Invalid email structure."
    };
  }
  if (DISPOSABLE_DOMAINS.has(domain)) {
    return {
      isValid: false,
      error: "Temporary or disposable email addresses are not allowed. Please enter your real email address."
    };
  }

  if (DUMMY_DOMAINS.has(domain)) {
    return {
      isValid: false,
      error: "Dummy or placeholder domains (e.g. example.com, test.com) are not allowed. Please enter a real user email."
    };
  }


  if (DUMMY_USERNAMES.has(username)) {
    return {
      isValid: false,
      error: "Generic test or dummy email usernames (e.g., test@..., dummy@...) are not allowed."
    };
  }

  
  if (/^(.)\1{3,}$/.test(username)) {
    return {
      isValid: false,
      error: "Email username appears to be a dummy pattern. Please provide a real email address."
    };
  }


  if (domain.endsWith(".invalid") || domain.endsWith(".test") || domain.endsWith(".local") || domain.endsWith(".example")) {
    return {
      isValid: false,
      error: "The email domain extension is invalid for real communications."
    };
  }

  return { isValid: true };
}
