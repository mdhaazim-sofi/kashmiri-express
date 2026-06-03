module {
  public type SchoolInfo = {
    name : Text;
    tagline : Text;
    type_ : Text;
    location : Text;
    officeHours : Text;
    email : Text;
    officePhone : Text;
    mobile : Text;
  };

  public type Leader = {
    name : Text;
    title : Text;
    message : Text;
  };

  public type Program = {
    class_ : Text;
    ageGroup : Text;
    subjects : [Text];
    description : Text;
  };

  public type Facility = {
    name : Text;
    description : Text;
  };

  public type Event = {
    title : Text;
    date : Text;
    description : Text;
    category : Text;
  };

  public type AdmissionsInfo = {
    eligibilityNote : Text;
    steps : [Text];
    contactNote : Text;
  };
};
