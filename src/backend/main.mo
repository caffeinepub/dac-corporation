import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Order "mo:core/Order";

actor {
  type ContactSubmission = {
    id : Nat;
    name : Text;
    email : Text;
    subject : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module ContactSubmission {
    public func compare(submission1 : ContactSubmission, submission2 : ContactSubmission) : Order.Order {
      Nat.compare(submission1.id, submission2.id);
    };
  };

  type Testimonial = {
    clientName : Text;
    company : Text;
    quote : Text;
  };

  type Service = {
    title : Text;
    description : Text;
    iconName : Text;
  };

  var nextContactId = 0;

  let contacts = Map.empty<Nat, ContactSubmission>();

  let testimonials = List.fromArray<Testimonial>([
    { clientName = "Alice Smith"; company = "Acme Corp"; quote = "DAC provided excellent service and support." },
    { clientName = "Bob Johnson"; company = "Tech Solutions"; quote = "Highly recommend DAC for their professionalism." },
  ]);

  let services = List.fromArray<Service>([
    { title = "Consulting"; description = "Expert business consulting services."; iconName = "consulting" },
    { title = "Software Development"; description = "Custom software solutions for your business needs."; iconName = "software" },
    { title = "Support"; description = "24/7 customer support and maintenance."; iconName = "support" },
  ]);

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, subject : Text, message : Text) : async () {
    if (Text.equal(name, "")) {
      Runtime.trap("Name cannot be empty");
    };
    if (Text.equal(email, "")) {
      Runtime.trap("Email cannot be empty");
    };

    let submission : ContactSubmission = {
      id = nextContactId;
      name;
      email;
      subject;
      message;
      timestamp = Time.now();
    };

    contacts.add(nextContactId, submission);
    nextContactId += 1;
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    contacts.values().toArray().sort();
  };

  public query ({ caller }) func getTestimonials() : async [Testimonial] {
    testimonials.toArray();
  };

  public query ({ caller }) func getServices() : async [Service] {
    services.toArray();
  };
};
