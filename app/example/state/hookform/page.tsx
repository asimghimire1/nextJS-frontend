"use client";
import { useForm } from "react-hook-form";
import { IsEmail } from "class-validator";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";

export class LoginDto {
  @IsEmail({}, { message: "Email lekh na bhai" })
  email: string = "";
}
export default function Page() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginDto>({
    defaultValues: {
      email: "",
    },
    resolver: classValidatorResolver(LoginDto),
  });
  const onSubmit = (data: LoginDto) => {
    alert(`Submitted email: ${data.email}`);
  };
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
        <input
          type="email"
          {...register("email", { required: "Email lekh na bhai" })}
          placeholder="Enter your email"
          className="border p-2"
        />
        {errors.email && (
          <span className="text-red-500">{errors.email.message}</span>
        )}
        <button type="submit" className="border p-2">
          Submit
        </button>
      </form>
    </div>
  );}




  //create a register form
  //implement validation using class-validator and react-hook-form
  // attribute -> email. username, pw
  // userForm, classValdator Form, isemail. lenght, matches
  // page : localhost:3005/example/state/register