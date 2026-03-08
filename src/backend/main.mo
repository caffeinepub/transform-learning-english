import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

actor {
  type Enquiry = {
    id : Nat;
    name : Text;
    phone : Text;
    courseInterest : Text;
    message : Text;
  };

  module Enquiry {
    public func compare(enquiry1 : Enquiry, enquiry2 : Enquiry) : Order.Order {
      Nat.compare(enquiry1.id, enquiry2.id);
    };
  };

  let enquiries = Map.empty<Nat, Enquiry>();
  var nextId = 0;

  public shared ({ caller }) func submitEnquiry(name : Text, phone : Text, courseInterest : Text, message : Text) : async () {
    let enquiry : Enquiry = {
      id = nextId;
      name;
      phone;
      courseInterest;
      message;
    };
    enquiries.add(nextId, enquiry);
    nextId += 1;
  };

  public query ({ caller }) func getAllEnquiries() : async [Enquiry] {
    enquiries.values().toArray().sort();
  };

  public query ({ caller }) func getEnquiryById(id : Nat) : async Enquiry {
    switch (enquiries.get(id)) {
      case (null) { Runtime.trap("Enquiry not found") };
      case (?enquiry) { enquiry };
    };
  };

  public query ({ caller }) func searchEnquiriesByName(name : Text) : async [Enquiry] {
    enquiries.values().toArray().filter(
      func(enquiry) {
        enquiry.name.contains(#text(name));
      }
    );
  };
};
