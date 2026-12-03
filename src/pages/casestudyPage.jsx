import { useParams, useNavigate } from "react-router-dom";

const caseStudies = [
  {
    id: 1,
    client: "Kory",
    challenge: "Modern contemporary seamless design",
    result: "Perfect transformation",
    description:
      "This project involved full interior planning, lighting design, and modern furniture selection.",
    images: {
      before:
      "https://cdn.decorilla.com/images/1200x740/91e72d4a-0fb5-4957-9c81-d65fd8474134/Sleek-Warm-Apartment-Design-Rendering.jpg?cv=1",
    after:
      "https://images.unsplash.com/photo-1617098474202-0d0d7f60c56b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEzfHx8ZW58MHx8fHx8",
    
    },
  },
  {
    id: 2,
    client: "Ananya",
    challenge: "Outdated interiors",
    result: "Elegant modern look",
    description:
      "We focused on warmth, comfort, and elegance while redesigning the space.",
  images: {
      before:
        "https://cdn.decorilla.com/images/1200x740/a579dbb9-940e-4f1e-8e8e-967460ab1b00/Black-and-White-LivingDining-Kitchen-Design-Rendering.jpg?cv=1",
      after:
        "https://images.unsplash.com/photo-1618221639244-c1a8502c0eb9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aW50ZXJpb3IlMjBkZXNpZ258ZW58MHwyfDB8fHww",
    },
  },
  
  {
    id: 3,
    challenge:
      "We needed functional interiors for a small apartment without making it feel cramped.",
    result:
      "The space feels larger, brighter, and beautifully organized. Every corner has a purpose now.",
    client: "Rohit",
    cta: "View More Details",
    images: {
      before:
        "https://cdn.decorilla.com/images/1200x740/b0123fe3-f535-488b-bd88-71a77be5ab1f/His-and-Hers-Home-Office-Design-Rendering.jpg?cv=1",
      after:
        "https://images.unsplash.com/photo-1615874694520-474822394e73?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aW50ZXJpb3IlMjBkZXNpZ258ZW58MHwyfDB8fHww",
    },
  },
  {
    id: 4,
    challenge:
      "We were confused about color palettes and furniture placement for our new home.",
    result:
      "The guidance was incredible. The colors, layout, and styling came together flawlessly.",
    client: "Meera",
    cta: "View More Details",
    images: {
      before:
        "https://cdn.decorilla.com/images/1200x740/9eb1df42-ea23-4516-818e-615225a6fbdc/New-Build-Modern-Home-Design-Rendering.jpg?cv=1",
      after:
        "https://images.unsplash.com/photo-1729086046027-09979ade13fd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGludGVyaW9yJTIwZGVzaWdufGVufDB8MnwwfHx8MA%3D%3D",
    },
  },
];

export default function CaseStudyPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const data = caseStudies.find(
    (item) => item.id === Number(id)
  );

  if (!data) {
    return <p className="text-center mt-20">Case Study Not Found</p>;
  }

  return (
    <div className="max-w-6xl mx-auto p-20 min-h-screen">
      {/* BACK */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6  text-sm bg-[#434341] text-white font-semibold p-2 rounded"
      >
        ← Back
      </button>

      <h1 className="text-3xl font-semibold mb-4">
        Client: {data.client}
      </h1>

      <p className="text-gray-600 mb-3">
        <strong>Challenge:</strong> {data.challenge}
      </p>

      <p className="text-gray-600 mb-6">
        <strong>Result:</strong> {data.result}
      </p>

      <p className="text-gray-700 mb-8">
        {data.description}
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold mb-2">Before</h3>
          <img
            src={data.images.before}
            className="rounded-xl"
            alt="Before"
          />
        </div>

        <div>
          <h3 className="font-semibold mb-2">After</h3>
          <img
            src={data.images.after}
            className="rounded-xl"
            alt="After"
          />
        </div>
      </div>
    </div>
  );
}
