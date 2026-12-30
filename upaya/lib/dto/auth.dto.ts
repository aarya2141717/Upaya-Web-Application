import {
  IsEmail,
  IsIn,
  IsNotEmpty,
  Matches,
  MinLength,
  Validate,
  ValidateIf,
  ValidatorConstraint,
  type ValidationArguments,
  type ValidatorConstraintInterface,
} from "class-validator";

@ValidatorConstraint({ name: "matchesPassword", async: false })
class MatchesPassword implements ValidatorConstraintInterface {
  validate(value: unknown, args: ValidationArguments) {
    return typeof value === "string" && value === (args.object as AuthDto).password;
  }

  defaultMessage() {
    return "Passwords do not match";
  }
}

export class AuthDto {
  mode: "register" | "login" | "forgot" = "login";

  @ValidateIf((form: AuthDto) => form.mode === "register")
  @IsNotEmpty({ message: "Please enter your name" })
  fullName = "";

  @ValidateIf((form: AuthDto) => form.mode === "register")
  @IsNotEmpty({ message: "Please enter your phone number" })
  @Matches(/^[0-9+\-\s()]{7,20}$/, { message: "Enter a valid phone number" })
  phone = "";

  @IsEmail({}, { message: "Please enter a valid email address" })
  email = "";

  @ValidateIf((form: AuthDto) => form.mode === "register" || form.mode === "login")
  @MinLength(8, { message: "Use at least 8 characters" })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, {
    message: "Include at least one letter and one number",
  })
  password = "";

  @ValidateIf((form: AuthDto) => form.mode === "register")
  @IsNotEmpty({ message: "Please confirm your password" })
  @Validate(MatchesPassword)
  confirmPassword = "";

  @ValidateIf((form: AuthDto) => form.mode === "register")
  @IsIn(["customer", "provider"], { message: "Choose customer or service provider" })
  role: "customer" | "provider" = "customer";

  @ValidateIf((form: AuthDto) => form.mode === "register")
  @IsNotEmpty({ message: "Please choose your area" })
  location = "";
}
