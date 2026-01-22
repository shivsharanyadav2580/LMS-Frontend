import React from "react";
import { useFetchCourseData } from "../hook";
import CourseCard from "./CourseCard";

const CoursesGrid = () => {
  const courseData = useFetchCourseData();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      
      {/* Heading */}
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        📚 Available Courses
      </h1>

      {/* Grid */}
      <div
        className="grid gap-6
                   grid-cols-1
                   sm:grid-cols-2
                   md:grid-cols-3
                   lg:grid-cols-4"
      >
        {courseData?.map((data, index) => (
          <CourseCard key={index} coursData={data} />
        ))}
      </div>
    </div>
  );
};

export default CoursesGrid;
