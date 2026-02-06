import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";

module {
  type OldPincode = Text;

  type OldContactInquiry = {
    id : Text;
    name : Text;
    phone : Text;
    message : Text;
  };

  type OldFarmContact = {
    phone : Text;
    openHours : Text;
    address : Text;
  };

  // Old actor type
  type OldActor = {
    pincodeStore : Map.Map<Text, OldPincode>;
    contactInquiries : List.List<OldContactInquiry>;
    farmContact : OldFarmContact;
  };

  type NewProduct = {
    id : Text;
    name : Text;
    category : Text;
    price : Nat;
    description : Text;
    imageUrl : Text;
  };

  // Customer-related types for new actor
  type NewCustomerInfo = {
    name : Text;
    phone : Text;
    address : Text;
  };

  type NewOrder = {
    id : Text;
    owner : Principal;
    items : [NewProduct];
    customer : NewCustomerInfo;
    totalAmount : Nat;
    paymentStatus : Text;
  };

  type NewShopContact = {
    phone : Text;
    openHours : Text;
    address : Text;
  };

  type NewUserProfile = {
    name : Text;
    phone : Text;
    address : Text;
  };

  // New actor type
  type NewActor = {
    orders : Map.Map<Text, NewOrder>;
    contactInquiries : List.List<OldContactInquiry>;
    shopContact : NewShopContact;
    products : Map.Map<Text, NewProduct>;
    configuration : ?{
      secretKey : Text;
      allowedCountries : [Text];
    };
    userProfiles : Map.Map<Principal, NewUserProfile>;
    orderCounter : Nat;
    inquiryCounter : Nat;
  };

  // Run internal transformation from old to new actor
  public func run(old : OldActor) : NewActor {
    // Check if this is an upgrade from the old poultry farm app
    if (old.pincodeStore.size() > 0 or old.contactInquiries.size() > 0 or old.farmContact.phone != "") {
      // Migrating from old app - initialize fresh cosmetics state
      {
        orders = Map.empty<Text, NewOrder>();
        contactInquiries = List.empty<OldContactInquiry>();
        shopContact = {
          phone = "+919039168670";
          openHours = "Mon-Fri 9am-5pm";
          address = "Karaipara, Ratanpur, Chhattisgarh 495442";
        };
        configuration = ?{
          secretKey = "sk_test_abc12394KLjd9JLD";
          allowedCountries = ["IN", "DE"];
        };
        products = Map.empty<Text, NewProduct>();
        userProfiles = Map.empty<Principal, NewUserProfile>();
        orderCounter = 0;
        inquiryCounter = 0;
      };
    } else {
      // Fresh installation or cosmetics app upgrade
      {
        orders = Map.empty<Text, NewOrder>();
        contactInquiries = List.empty<OldContactInquiry>();
        shopContact = {
          phone = "+919039168670";
          openHours = "Mon-Fri 9am-5pm";
          address = "Karaipara, Ratanpur, Chhattisgarh 495442";
        };
        configuration = ?{
          secretKey = "sk_test_abc12394KLjd9JLD";
          allowedCountries = ["IN", "DE"];
        };
        products = Map.empty<Text, NewProduct>();
        userProfiles = Map.empty<Principal, NewUserProfile>();
        orderCounter = 0;
        inquiryCounter = 0;
      };
    };
  };
};
