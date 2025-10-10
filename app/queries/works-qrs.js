"use server";

import dbConnect from "@/config/db";
import Work from "@/models/Work";

export async function getWorks(limit = 10) {
   await dbConnect();
   try {
      const works = await Work.find({})
         .sort({ createdAt: -1 }) // latest first
         .limit(limit)
         .lean();
      return JSON.parse(JSON.stringify(works));
   } catch (error) {
      console.error("❌ Error fetching works:", error);
      return [];
   }
}

export async function getLatestThreeWorks() {
   await dbConnect();
   try {
      const works = await Work.find({})
         .sort({ createdAt: -1 }) // latest first
         .limit(3)
         .lean();
      return JSON.parse(JSON.stringify(works));
   } catch (error) {
      console.error("❌ Error fetching latest works:", error);
      return [];
   }
}
