import Types "../types/school";

module {
  public func getSchoolInfo() : Types.SchoolInfo {
    {
      name = "H&H Associate";
      tagline = "Nurturing Minds, Building Futures";
      type_ = "Primary School";
      location = "Saket, New Delhi";
      officeHours = "6:10 AM to 4:20 PM";
      email = "H&HBA@RediffMail.com";
      officePhone = "+91 11-47514434";
      mobile = "+971 557711357";
    };
  };

  public func getLeadership() : [Types.Leader] {
    [
      {
        name = "Hamnah Mudasir";
        title = "Chairman";
        message = "At H&H Associate, we believe every child carries the spark of greatness. Our mission is to create a safe, nurturing, and stimulating environment where young learners develop not only academic excellence but also strong values, curiosity, and the confidence to explore the world around them. Together, we are building the leaders of tomorrow.";
      },
      {
        name = "Muhammed Haazim Sofi";
        title = "Principal";
        message = "Education at the primary level is the foundation upon which a child's entire future is built. At H&H Associate, our dedicated faculty works tirelessly to ensure that every student receives personalised attention, encouraging a love for learning from the very first day. We are committed to academic rigour paired with joyful discovery.";
      },
    ];
  };

  public func getPrograms() : [Types.Program] {
    [
      {
        class_ = "Class I";
        ageGroup = "6–7 years";
        subjects = ["English", "Hindi", "Mathematics", "Environmental Studies", "Art & Craft"];
        description = "A gentle introduction to structured learning, focusing on literacy, numeracy, and creative expression.";
      },
      {
        class_ = "Class II";
        ageGroup = "7–8 years";
        subjects = ["English", "Hindi", "Mathematics", "Environmental Studies", "Drawing"];
        description = "Building on foundational skills with greater emphasis on reading comprehension and problem-solving.";
      },
      {
        class_ = "Class III";
        ageGroup = "8–9 years";
        subjects = ["English", "Hindi", "Mathematics", "Science", "Social Studies", "Computer Basics"];
        description = "Introduction to dedicated Science and Social Studies streams, encouraging inquiry-based learning.";
      },
      {
        class_ = "Class IV";
        ageGroup = "9–10 years";
        subjects = ["English", "Hindi", "Mathematics", "Science", "Social Studies", "Computer Science"];
        description = "Deepening subject knowledge with project-based activities and collaborative group work.";
      },
      {
        class_ = "Class V";
        ageGroup = "10–11 years";
        subjects = ["English", "Hindi", "Mathematics", "Science", "Social Studies", "Computer Science", "Moral Science"];
        description = "The capstone of primary education, preparing students for middle school through comprehensive learning and leadership opportunities.";
      },
    ];
  };

  public func getFacilities() : [Types.Facility] {
    [
      {
        name = "Modern Classrooms";
        description = "Bright, spacious, and child-friendly classrooms equipped with interactive whiteboards, age-appropriate furniture, and ventilation designed for focused learning.";
      },
      {
        name = "Library";
        description = "A well-stocked library with a curated collection of storybooks, encyclopaedias, and educational resources that inspire a lifelong love of reading.";
      },
      {
        name = "Computer Laboratory";
        description = "A fully equipped computer lab with modern hardware and child-safe internet access, introducing students to digital literacy from Class III onwards.";
      },
      {
        name = "Sports Ground";
        description = "A dedicated outdoor sports area for physical education, team sports, and recreational activities, promoting health, teamwork, and sportsmanship.";
      },
      {
        name = "Cafeteria";
        description = "A clean and hygienic cafeteria providing nutritious, freshly prepared meals and snacks designed to keep young minds energised throughout the school day.";
      },
      {
        name = "Medical Room";
        description = "An in-campus medical room staffed with trained first-aid personnel, ensuring the health and well-being of every student and staff member.";
      },
    ];
  };

  public func getEvents() : [Types.Event] {
    [
      {
        title = "Annual Sports Day";
        date = "February 15, 2025";
        description = "A vibrant day of athletics, team sports, and friendly competitions celebrating the physical talents of our students.";
        category = "upcoming";
      },
      {
        title = "Science & Art Exhibition";
        date = "March 10, 2025";
        description = "Students from Classes I–V showcase innovative science projects and creative artworks to parents and the community.";
        category = "upcoming";
      },
      {
        title = "Annual Day Celebration";
        date = "April 5, 2025";
        description = "A grand cultural event featuring performances, award ceremonies, and a celebration of the academic year's achievements.";
        category = "upcoming";
      },
      {
        title = "Republic Day Programme";
        date = "January 26, 2025";
        description = "A patriotic celebration honouring the Constitution of India, with flag hoisting, speeches, and cultural performances by students.";
        category = "past";
      },
      {
        title = "Winter Carnival";
        date = "December 20, 2024";
        description = "An end-of-year festive event with games, music, and a prize distribution ceremony recognising academic and co-curricular excellence.";
        category = "past";
      },
    ];
  };

  public func getAdmissions() : Types.AdmissionsInfo {
    {
      eligibilityNote = "H&H Associate welcomes children between the ages of 6 and 11 years (Classes I to V). Admissions are granted on the basis of available seats, age-appropriate placement, and a brief interaction with the child and parent/guardian.";
      steps = [
        "Collect or download the Admission Enquiry Form from the school office.",
        "Submit the completed form along with required documents: birth certificate, previous school report card (if applicable), passport-size photographs, and parent/guardian ID proof.",
        "Attend a scheduled parent-child interaction session with the Principal.",
        "Receive admission confirmation and fee details from the school office.",
        "Complete fee payment and collect the Welcome Kit including uniform details, booklist, and school calendar.",
      ];
      contactNote = "For admissions enquiries, please contact the school office during office hours (6:10 AM – 4:20 PM) at +91 11-47514434 or email H&HBA@RediffMail.com.";
    };
  };
};
