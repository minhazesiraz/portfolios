import dbConnect from "@/config/db";
import Testimonial from "@/models/Testimonial";

export async function GET() {
   await dbConnect();

   try {
      const testimonials = await Testimonial.find().sort({ createdAt: -1 });
      return Response.json({ success: true, testimonials });
   } catch (error) {
      return Response.json(
         { success: false, error: "Failed to fetch testimonials." },
         { status: 500 }
      );
   }
}

export async function POST(request) {
   await connectToDatabase();

   try {
      const body = await request.json();
      const { name, designation, company, message, avatar, rating } = body;

      const testimonial = new Testimonial({
         name,
         designation,
         company,
         message,
         avatar,
         rating
      });
      await testimonial.save();

      return Response.json({ success: true, testimonial });
   } catch (error) {
      return Response.json(
         { success: false, error: "Failed to save testimonial." },
         { status: 500 }
      );
   }
}
