export interface CountryCodeOption {
  iso: string;
  name: string;
  dialCode: string;
  flag: string;
  minDigits: number;
  maxDigits: number;
  placeholder: string;
}

export const DEFAULT_COUNTRY_ISO = "IN";

export const COUNTRY_CODES: CountryCodeOption[] = [
  { iso: "IN", name: "India", dialCode: "+91", flag: "🇮🇳", minDigits: 10, maxDigits: 10, placeholder: "98765 43210" },
  { iso: "US", name: "United States", dialCode: "+1", flag: "🇺🇸", minDigits: 10, maxDigits: 10, placeholder: "415 555 0199" },
  { iso: "CA", name: "Canada", dialCode: "+1", flag: "🇨🇦", minDigits: 10, maxDigits: 10, placeholder: "416 555 0199" },
  { iso: "GB", name: "United Kingdom", dialCode: "+44", flag: "🇬🇧", minDigits: 10, maxDigits: 10, placeholder: "7700 900123" },
  { iso: "AE", name: "United Arab Emirates", dialCode: "+971", flag: "🇦🇪", minDigits: 9, maxDigits: 9, placeholder: "50 123 4567" },
  { iso: "SG", name: "Singapore", dialCode: "+65", flag: "🇸🇬", minDigits: 8, maxDigits: 8, placeholder: "8123 4567" },
  { iso: "AU", name: "Australia", dialCode: "+61", flag: "🇦🇺", minDigits: 9, maxDigits: 9, placeholder: "412 345 678" },
  { iso: "DE", name: "Germany", dialCode: "+49", flag: "🇩🇪", minDigits: 10, maxDigits: 11, placeholder: "151 23456789" },
  { iso: "FR", name: "France", dialCode: "+33", flag: "🇫🇷", minDigits: 9, maxDigits: 9, placeholder: "6 12 34 56 78" },
  { iso: "JP", name: "Japan", dialCode: "+81", flag: "🇯🇵", minDigits: 10, maxDigits: 10, placeholder: "90 1234 5678" },
  { iso: "SA", name: "Saudi Arabia", dialCode: "+966", flag: "🇸🇦", minDigits: 9, maxDigits: 9, placeholder: "50 123 4567" },
  { iso: "MY", name: "Malaysia", dialCode: "+60", flag: "🇲🇾", minDigits: 9, maxDigits: 10, placeholder: "12 345 6789" },
  { iso: "QA", name: "Qatar", dialCode: "+974", flag: "🇶🇦", minDigits: 8, maxDigits: 8, placeholder: "3312 3456" },
  { iso: "KW", name: "Kuwait", dialCode: "+965", flag: "🇰🇼", minDigits: 8, maxDigits: 8, placeholder: "5001 2345" },
  { iso: "OM", name: "Oman", dialCode: "+968", flag: "🇴🇲", minDigits: 8, maxDigits: 8, placeholder: "9212 3456" },
  { iso: "BH", name: "Bahrain", dialCode: "+973", flag: "🇧🇭", minDigits: 8, maxDigits: 8, placeholder: "3600 1234" },
  { iso: "LK", name: "Sri Lanka", dialCode: "+94", flag: "🇱🇰", minDigits: 9, maxDigits: 9, placeholder: "71 234 5678" },
  { iso: "BD", name: "Bangladesh", dialCode: "+880", flag: "🇧🇩", minDigits: 10, maxDigits: 10, placeholder: "1712 345678" },
  { iso: "NP", name: "Nepal", dialCode: "+977", flag: "🇳🇵", minDigits: 10, maxDigits: 10, placeholder: "984 1234567" },
  { iso: "NL", name: "Netherlands", dialCode: "+31", flag: "🇳🇱", minDigits: 9, maxDigits: 9, placeholder: "6 12345678" },
  { iso: "CH", name: "Switzerland", dialCode: "+41", flag: "🇨🇭", minDigits: 9, maxDigits: 9, placeholder: "78 123 45 67" },
  { iso: "SE", name: "Sweden", dialCode: "+46", flag: "🇸🇪", minDigits: 9, maxDigits: 10, placeholder: "70 123 45 67" },
  { iso: "IE", name: "Ireland", dialCode: "+353", flag: "🇮🇪", minDigits: 9, maxDigits: 9, placeholder: "85 123 4567" },
  { iso: "NZ", name: "New Zealand", dialCode: "+64", flag: "🇳🇿", minDigits: 8, maxDigits: 10, placeholder: "21 123 4567" },
  { iso: "ZA", name: "South Africa", dialCode: "+27", flag: "🇿🇦", minDigits: 9, maxDigits: 9, placeholder: "71 123 4567" },
  { iso: "BR", name: "Brazil", dialCode: "+55", flag: "🇧🇷", minDigits: 10, maxDigits: 11, placeholder: "11 91234 5678" },
  { iso: "MX", name: "Mexico", dialCode: "+52", flag: "🇲🇽", minDigits: 10, maxDigits: 10, placeholder: "55 1234 5678" },
  { iso: "PH", name: "Philippines", dialCode: "+63", flag: "🇵🇭", minDigits: 10, maxDigits: 10, placeholder: "917 123 4567" },
  { iso: "ID", name: "Indonesia", dialCode: "+62", flag: "🇮🇩", minDigits: 9, maxDigits: 12, placeholder: "812 3456 7890" },
  { iso: "TH", name: "Thailand", dialCode: "+66", flag: "🇹🇭", minDigits: 9, maxDigits: 9, placeholder: "81 234 5678" },
  { iso: "KR", name: "South Korea", dialCode: "+82", flag: "🇰🇷", minDigits: 9, maxDigits: 10, placeholder: "10 1234 5678" },
  { iso: "CN", name: "China", dialCode: "+86", flag: "🇨🇳", minDigits: 11, maxDigits: 11, placeholder: "138 0013 8000" },
  { iso: "HK", name: "Hong Kong", dialCode: "+852", flag: "🇭🇰", minDigits: 8, maxDigits: 8, placeholder: "5123 4567" },
  { iso: "IT", name: "Italy", dialCode: "+39", flag: "🇮🇹", minDigits: 9, maxDigits: 10, placeholder: "312 345 6789" },
  { iso: "ES", name: "Spain", dialCode: "+34", flag: "🇪🇸", minDigits: 9, maxDigits: 9, placeholder: "612 34 56 78" },
];

export function getCountryByIso(iso: string): CountryCodeOption {
  return (
    COUNTRY_CODES.find((c) => c.iso === iso) || COUNTRY_CODES[0]
  );
}

export interface PhoneValidationResult {
  valid: boolean;
  digits: string;
  error?: string;
}

export function validatePhoneForCountry(
  rawPhone: string,
  country: CountryCodeOption
): PhoneValidationResult {
  const cleaned = rawPhone.replace(/[\s\-()]/g, "");

  if (!cleaned) {
    return {
      valid: false,
      digits: "",
      error: "Please enter your phone number.",
    };
  }

  if (!/^\d+$/.test(cleaned)) {
    return {
      valid: false,
      digits: cleaned,
      error: "Please enter digits only (without the country code).",
    };
  }

  const lengthValid =
    cleaned.length >= country.minDigits && cleaned.length <= country.maxDigits;

  if (!lengthValid) {
    const digitRequirement =
      country.minDigits === country.maxDigits
        ? `${country.minDigits} digits`
        : `${country.minDigits}–${country.maxDigits} digits`;

    return {
      valid: false,
      digits: cleaned,
      error: `Please enter a valid ${country.name} (${country.dialCode}) phone number (${digitRequirement}).`,
    };
  }

  return {
    valid: true,
    digits: cleaned,
  };
}
