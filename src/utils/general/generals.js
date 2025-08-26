export const convertPhoneNumber = (phoneNumber) => {
  if (!phoneNumber) return "+996 (XXX) XXX-XXX";
  const numberOnly = phoneNumber?.replace(/\D/g, "");

  const formattedNumber = `+996 (${numberOnly?.slice(
    3,
    6
  )}) ${numberOnly?.slice(6, 9)}-${numberOnly?.slice(9, 12)}`;

  return formattedNumber;
};
