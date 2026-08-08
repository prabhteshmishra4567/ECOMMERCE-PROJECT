export function validateCustomerDetails(fields) {
  const errors = {};

  if (!fields.fullName.trim()) {
    errors.fullName = "Full name is required";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = "Enter a valid email address";
  }

  if (!/^\d{10}$/.test(fields.phone.trim())) {
    errors.phone = "Phone number must be exactly 10 digits";
  }

  if (!fields.address.trim()) {
    errors.address = "Address is required";
  }

  if (!fields.city.trim()) {
    errors.city = "City is required";
  }

  if (!fields.state.trim()) {
    errors.state = "State is required";
  }

  if (!/^\d{6}$/.test(fields.pincode.trim())) {
    errors.pincode = "Pincode must be exactly 6 digits";
  }

  return errors;
}
