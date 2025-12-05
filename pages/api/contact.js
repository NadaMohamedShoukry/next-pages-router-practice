// //Can be named anything not only handler

import { supabase } from "@/lib/supabase";

// runs on the server
export default async function handler(req, res) {
  // res.status(200).json({ data: "TEST" });
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Please make a POST request",
    });
  }
  // convert to an object
  const contactData = JSON.parse(req.body);
  // const contactData = {
  //   fullName: "Nada",
  //   email: "nada@gmail.com",
  //   subject: "booking",
  //   message: "Hello Nadoo",
  // };
  const { error } = await supabase.from("contact").insert([contactData]);
  if (error)
    res.status(500).json({
      success: false,
      message: "Could not send your message. Please try again",
    });
  res.status(200).json({
    success: true,
    message: "Thanks for your message! We will be in touch soon!",
  });
}
