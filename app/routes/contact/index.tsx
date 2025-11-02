import { data, Form } from "react-router";
import type { Route } from "./+types/index";
import { useState, type FormEvent } from "react";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "Portfolio-website | Contact Us" },
    {
      name: "description",
      content: "Portfolio website created with react router 7",
    },
  ];
}

// export async function action({ request }: Route.ActionArgs) {
//   const formData = await request.formData();
//   const name = formData.get("name") as string;
//   const email = formData.get("email") as string;
//   const subject = formData.get("subject") as string;
//   const message = formData.get("message") as string;
//   const errors: Record<string, string> = {};
//   if (!name.trim()) errors.name = "Name is required";
//   if (!email.trim()) {
//     errors.email = "Email is required";
//   } else if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
//     errors.email = "Invalid email address";
//   }
//   if (!subject.trim()) errors.subject = "Subject is required";
//   if (!message.trim()) errors.message = "Message is required";
//   if (Object.keys(errors).length > 0) {
//     return { errors };
//   }
//   const data = {
//     name,
//     email,
//     subject,
//     message,
//   };
//   return { message: "Form is submitted successfully", data };
// }

const ContactPage = ({ actionData }: Route.ComponentProps) => {
  // const errors = actionData?.errors || {};

  const [result, setResult] = useState("");
  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target as HTMLFormElement);
    formData.append("access_key", import.meta.env.VITE_FORM_KEY);
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });
    const data = await response.json();
    if (data.success) {
      setResult("Form Submitted Successfully");
      (event.target as HTMLFormElement).reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-gray-900 px-6 py-8 mt-12">
      <h2
        className="text-3xl font-bold text-white
            mb-8 text-center"
      >
        📨 Contact Me
      </h2>
      {/* {actionData?.message ? (
        <p
          className="mb-6 bg-green-700 text-green-100 text-center rounded-lg
      border border-green-500 shadow-md py-2"
        >
          {actionData.message}
        </p>
      ) : null} */}
      <form onSubmit={onSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-300 pl-1"
          >
            Full Name
          </label>
          <input
            type="text"
            className="w-full mt-1 px-4 py-2 border border-gray-700 rounded-lg bg-gray-800
          text-gray-100"
            id="name"
            name="name"
            required
          />
          {/* {errors.name && (
            <p className="text-red-400 text-sm mt-1">{errors.name}</p>
          )} */}
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-300 pl-1"
          >
            Email
          </label>
          <input
            type="text"
            className="w-full mt-1 px-4 py-2 border border-gray-700 rounded-lg bg-gray-800
          text-gray-100"
            id="email"
            name="email"
            required
          />
          {/* {errors.email && (
            <p className="text-red-400 text-sm mt-1">{errors.email}</p>
          )} */}
        </div>
        <div>
          <label
            htmlFor="subject"
            className="block text-sm font-medium text-gray-300 pl-1"
          >
            Subject
          </label>
          <input
            type="text"
            className="w-full mt-1 px-4 py-2 border border-gray-700 rounded-lg bg-gray-800
          text-gray-100"
            id="subject"
            name="subject"
            required
          />
          {/* {errors.subject && (
            <p className="text-red-400 text-sm mt-1">{errors.subject}</p>
          )} */}
        </div>
        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-gray-300 pl-1"
          >
            Message
          </label>
          <textarea
            className="w-full mt-1 px-4 py-2 border border-gray-700 rounded-lg bg-gray-800
          text-gray-100"
            id="message"
            name="message"
            required
          />
          {/* {errors.message && (
            <p className="text-red-400 text-sm mt-1">{errors.message}</p>
          )} */}
        </div>
        <button
          type="submit"
          className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700
        cursor-pointer rounded-lg text-gray-200"
        >
          Send Message
        </button>
      </form>
      <span>{result}</span>
    </div>
  );
};

export default ContactPage;
