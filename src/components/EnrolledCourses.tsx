import Image from "next/image";

const EnrolledCourses = () => {
  const CourseData = [
    {
      id: 1,
      title: "Anxiety Short Course for Everyone | Soulspace",
      image: "/EC1.png",
      lessons: 52,
    },
    {
      id: 2,
      title: "Anxiety Short Course for Everyone | Soulspace",
      image: "/EC2.png",
      lessons: 52,
    },
    {
      id: 3,
      title: "Anxiety Short Course for Everyone | Soulspace",
      image: "/EC3.png",
      lessons: 52,
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-4 xl:gap-17 pb-10">
      {CourseData.map((item) => (
        <div key={item.id} className="col-span-1">
          <div>
            <Image src={item.image} width={600} height={404} alt={item.title} />
          </div>

          <div className="mt-6">
            <h3 className="text-lg xl:text-[26px] font-medium">{item.title}</h3>
            <p className="bg-[#E5EAEB] dark:bg-gray-700 rounded-2xl inline-block px-3 mt-3">
              {item.lessons} Lessons
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EnrolledCourses;
