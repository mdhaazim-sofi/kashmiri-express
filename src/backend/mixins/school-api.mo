import Types "../types/school";
import SchoolLib "../lib/school";

mixin () {
  public query func getSchoolInfo() : async Types.SchoolInfo {
    SchoolLib.getSchoolInfo();
  };

  public query func getLeadership() : async [Types.Leader] {
    SchoolLib.getLeadership();
  };

  public query func getPrograms() : async [Types.Program] {
    SchoolLib.getPrograms();
  };

  public query func getFacilities() : async [Types.Facility] {
    SchoolLib.getFacilities();
  };

  public query func getEvents() : async [Types.Event] {
    SchoolLib.getEvents();
  };

  public query func getAdmissions() : async Types.AdmissionsInfo {
    SchoolLib.getAdmissions();
  };
};
