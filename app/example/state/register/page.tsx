"use client";
import { useForm } from "react-hook-form";
import { IsEmail, Length, Matches } from "class-validator";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";

export class RegisterDto {
  @IsEmail({}, { message: "Email lekh na bhai" })
  email: string = "";

  @Length(3, 20, { message: "Username 3 dekhi 20 character ko hunu parxa" })
  username: string = "";

  @Length(8, 30, { message: "Password kamti ma 8 character ko hunu parxa" })
  @Matches(/^(?=.*[A-Za-z])(?=.*[0-9])/, {
    message: "Password lekh nai parxa, letter ra number ko combination hunu parxa",
  })
  password: string = "";
}

export default function Page() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterDto>({
    defaultValues: {
      email: "",
      username: "",
      password: "",
    },
    resolver: classValidatorResolver(RegisterDto),
  });

  const onSubmit = (data: RegisterDto) => {
    alert(`Registered: ${data.username} (${data.email})`);
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
        <input
          type="email"
          {...register("email")}
          placeholder="Enter your email"
          className="border p-2"
        />
        {errors.email && (
          <span className="text-red-500">{errors.email.message}</span>
        )}

        <input
          type="text"
          {...register("username")}
          placeholder="Enter your username"
          className="border p-2"
        />
        {errors.username && (
          <span className="text-red-500">{errors.username.message}</span>
        )}

        <input
          type="password"
          {...register("password")}
          placeholder="Enter your password"
          className="border p-2"
        />
        {errors.password && (
          <span className="text-red-500">{errors.password.message}</span>
        )}

        <button type="submit" className="border p-2">
          Register
        </button>
      </form>
    </div>
  );
}
