import doc from "../assets/doc.jpg";
import ai from "../assets/ai.jpg";
import kitchen from "../assets/kitchen.jpg";
import mark from "../assets/mark.jpg";
import contact from "../assets/contact.png";

const projects = [
  {
    id: 1,
    image: doc,
    description:
      "Healix Hospital Management is a role-based system for users, staff, and doctors. Users can book appointments, manage profiles, and make payments via Razorpay. Staff track patient bookings and payment status. Doctors manage availability and view appointments. Secure login ensures only authorized users access the system.",
    front: "https://github.com/Vengadesanofficial/DocotFrontEnd.git",
    back: "https://github.com/Vengadesanofficial/DoctorBackend.git",
    live: "https://healixspeciality.netlify.app/",
  },
  {
    id: 2,
    image: ai,
    description:
      "Illustra AI is an AI-powered app that turns text prompts into stunning images. \
Users can explore the tool without logging in. \
New users receive 5 free credits on signup. \
Image generation is instant and high-quality. \
Secure authentication protects user data. \
Once credits run out, users must subscribe to continue. \
Razorpay is integrated for smooth subscription payments. \
Users can download generated images easily. \
The platform ensures a seamless user experience. \
Perfect for creative, personal, or professional use.",
    front: "https://github.com/Vengadesanofficial/IllustraAI-Frontend.git",
    back: "https://github.com/Vengadesanofficial/IllustraAI-Backend.git",
    live: "https://illustraai.netlify.app/",
  },
  {
    id: 3,
    image: kitchen,
    description:
      'Kitchen Recipe Management is a user-friendly app for browsing, saving, and sharing recipes. \
Users can explore all recipes without logging in. \
To save or add recipes, login is required. \
Secure authentication protects user data. \
Users have a "My Recipes" section to manage their uploads. \
They can track how many recipes they’ve contributed. \
Recipes can be organized for quick access. \
The platform promotes easy learning and cooking collaboration. \
Designed for a smooth and personalized user experience. \
Great for home cooks and food enthusiasts alike.',
    front:
      "https://github.com/Vengadesanofficial/Kitchen_Recipe_Mangement-FrontEnd.git",
    back: "https://github.com/Vengadesanofficial/kitchen_Recipe_Management-Backend.git",
    live: "https://dishdashrecipe.netlify.app/",
  },
  {
    id: 4,
    image: contact,
    description:
      "Contact Management App is a simple React contact management application where users can add, edit, view, and delete contacts. \
Each contact includes name, email, phone, address, and image. \
Features: \
Add new contacts with name, email, phone, address, and image. \
Edit existing contact details. \
Delete contacts permanently. \
View contact details in a modal. \
Search contacts by name.",
    front: "https://github.com/Vengadesanofficial/contact-frontend.git",
    back: "https://github.com/Vengadesanofficial/contact-backend.git",
    live: "https://contact-make.netlify.app/",
  },
  {
    id: 5,
    image: mark,
    description:
      "Markdown Live Editor Preview is a full-stack app that converts plain text into styled content in real-time. \
Users can see changes instantly as they type. \
Live preview enhances writing and formatting accuracy. \
Supports custom font size and font type adjustments. \
Offers personalized styling for better readability. \
Built for smooth, interactive editing experiences. \
Ideal for writers, developers, and content creators. \
Simple UI with dynamic content rendering. \
No need to refresh or save to preview changes. \
Great for markdown-based writing and formatting tasks.",
    front:
      "https://github.com/Vengadesanofficial/Mark_Down_Live-Preview-Front-End.git",
    back: "https://github.com/Vengadesanofficial/Mark_Down_Live-Preview-Backend.git",
    live: "https://profound-beignet-ffc61c.netlify.app/",
  },
];

export default projects;
