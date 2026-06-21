import { useState } from 'react'
import { Button } from "flowbite-react";
import { useForm } from 'react-hook-form';

export default function HomeView() {
  const [count, setCount] = useState(0)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  return (
    <>
      <h1 className="text-3xl font-bold text-red-500">
        Hello world!
      </h1>
      <Button>Click me</Button>

      <form onSubmit={handleSubmit((data) => console.log(data))} >
        <input {...register('firstName')} />
        <input {...register('lastName', { required: true })} />
        {errors.lastName && <p>Last name is required.</p>}
        <input {...register('age', { pattern: /\d+/ })} />
        {errors.age && <p>Please enter number for age.</p>}
        <input type="submit" />
      </form>
    </>
  )
}
