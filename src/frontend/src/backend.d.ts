import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Leader {
    title: string;
    name: string;
    message: string;
}
export interface Event {
    title: string;
    date: string;
    description: string;
    category: string;
}
export interface Facility {
    name: string;
    description: string;
}
export interface SchoolInfo {
    officeHours: string;
    tagline: string;
    name: string;
    type: string;
    email: string;
    mobile: string;
    officePhone: string;
    location: string;
}
export interface AdmissionsInfo {
    contactNote: string;
    eligibilityNote: string;
    steps: Array<string>;
}
export interface Program {
    subjects: Array<string>;
    class: string;
    description: string;
    ageGroup: string;
}
export interface backendInterface {
    getAdmissions(): Promise<AdmissionsInfo>;
    getEvents(): Promise<Array<Event>>;
    getFacilities(): Promise<Array<Facility>>;
    getLeadership(): Promise<Array<Leader>>;
    getPrograms(): Promise<Array<Program>>;
    getSchoolInfo(): Promise<SchoolInfo>;
}
