import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";

@Controller("auth")
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post("register")
  register(
    @Body("email") email: string,
    @Body("password") password: string,
    @Body("name") name?: string,
  ) {
    return this.auth.register(email, password, name);
  }

  @Post("login")
  login(@Body("email") email: string, @Body("password") password: string) {
    return this.auth.login(email, password);
  }
}
