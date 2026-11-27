import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import studentSchema from "../lib/studentSchema";
import { Button } from "./ui/button";

const StudentForm = ({ addOn }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(studentSchema),
    defaultValues: { name: "", age: "", email: "", course: "" },
  });

  const submit = (data) => {
    addOn(data);
    reset();
  };

  return (
    <form className="flex flex-col gap-2" onSubmit={handleSubmit(submit)} noValidate>
      <input {...register("name")} placeholder="Enter the name" />
      <p className="text-red-600">{errors.name?.message}</p>

      <input {...register("age")} type="number" placeholder="Enter the age" />
       <p className="text-red-600">{errors.age?.message}</p>

      <input {...register("email")} type="email" placeholder="Enter the email" />
      <p className="text-red-600">{errors.email?.message}</p>

      <select {...register("course")} defaultValue="">
        <option value="">Select a course</option>
        <option value="CSE">CSE</option>
        <option value="IT">IT</option>
        <option value="ECE">ECE</option>
        <option value="EEE">EEE</option>
      </select>
      <p className="text-red-600">{errors.course?.message}</p>

      <Button type="submit">Add Student</Button>
    </form>
  );
};

export default StudentForm;
