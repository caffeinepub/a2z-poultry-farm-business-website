import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Int "mo:core/Int";
import Stripe "stripe/stripe";
import OutCall "http-outcalls/outcall";
import Migration "migration";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

(with migration = Migration.run)
actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Management
  public type UserProfile = {
    name : Text;
    phone : Text;
    address : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller.notEqual(user) and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Product related
  public type Product = {
    id : Text;
    name : Text;
    category : Text;
    price : Nat;
    description : Text;
    imageUrl : Text;
  };

  let products = Map.empty<Text, Product>();

  // Product Management Methods - Public access for browsing
  public query func getProducts() : async [Product] {
    products.values().toArray();
  };

  public query func getProduct(id : Text) : async Product {
    let product = products.get(id);
    switch product {
      case (null) { Runtime.trap("Product not found") };
      case (?value) { value };
    };
  };

  public query func searchProducts(search : Text) : async [Product] {
    let filtered = products.values().filter(
      func(product) {
        product.name.contains(#text search) or product.description.contains(#text search);
      }
    );
    filtered.toArray();
  };

  // Order related types
  public type CustomerInfo = {
    name : Text;
    phone : Text;
    address : Text;
  };

  public type Order = {
    id : Text;
    owner : Principal;
    items : [Product];
    customer : CustomerInfo;
    totalAmount : Nat;
    paymentStatus : Text;
  };

  let orders = Map.empty<Text, Order>();
  var orderCounter : Nat = 0;

  // Order Management Methods
  public shared ({ caller }) func submitOrder(items : [Product], customer : CustomerInfo, totalAmount : Nat, makeDemoPayment : Bool, sessionId : ?Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can place orders");
    };

    var paymentStatus : Text = "pending";

    switch (sessionId, makeDemoPayment) {
      case (null, true) { paymentStatus := "demo-paid" };
      case (?session, false) {
        let stripeStatus = await Stripe.getSessionStatus(getStripeConfiguration(), session, transform);
        switch stripeStatus {
          case (#completed { response }) { paymentStatus := response };
          case (#failed { error }) { Runtime.trap(error) };
        };
      };
      case (_) { Runtime.trap("Invalid payment configuration") };
    };

    orderCounter += 1;
    let orderId = "order-" # orderCounter.toText();

    let order : Order = {
      id = orderId;
      owner = caller;
      items;
      customer;
      totalAmount;
      paymentStatus;
    };

    orders.add(order.id, order);
    order.id;
  };

  public query ({ caller }) func getOrder(id : Text) : async Order {
    let order = orders.get(id);
    switch (order) {
      case (null) { Runtime.trap("Order not found") };
      case (?o) {
        // Users can only view their own orders, admins can view all
        if (caller.notEqual(o.owner) and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own orders");
        };
        o;
      };
    };
  };

  public query ({ caller }) func getMyOrders() : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can view orders");
    };
    let userOrders = orders.values().filter(func(order) { Principal.equal(order.owner, caller) });
    userOrders.toArray();
  };

  public query ({ caller }) func getAllOrders() : async [Order] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all orders");
    };
    orders.values().toArray();
  };

  // Stripe Payment Integration
  var configuration : ?Stripe.StripeConfiguration = ?{
    secretKey = "sk_test_abc12394KLjd9JLD";
    allowedCountries = ["IN", "DE"];
  };

  public query func isStripeConfigured() : async Bool {
    configuration != null;
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can configure Stripe");
    };
    configuration := ?config;
  };

  func getStripeConfiguration() : Stripe.StripeConfiguration {
    switch (configuration) {
      case (null) { Runtime.trap("Stripe is not configured") };
      case (?config) { config };
    };
  };

  public shared ({ caller }) func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can check payment status");
    };
    await Stripe.getSessionStatus(getStripeConfiguration(), sessionId, transform);
  };

  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can create checkout sessions");
    };
    await Stripe.createCheckoutSession(getStripeConfiguration(), Principal.fromText("2vxsx-fae"), items, successUrl, cancelUrl, transform);
  };

  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // Contact Information
  public type ContactInquiry = {
    id : Text;
    name : Text;
    phone : Text;
    message : Text;
  };

  public type ShopContact = {
    phone : Text;
    openHours : Text;
    address : Text;
  };

  var contactInquiries = List.empty<ContactInquiry>();
  var inquiryCounter : Nat = 0;

  let shopContact : ShopContact = {
    phone = "+919039168670";
    openHours = "Mon-Fri 9am-5pm";
    address = "Karaipara, Ratanpur, Chhattisgarh 495442";
  };

  // Public - guests can submit inquiries
  public shared func submitContactInquiry(name : Text, phone : Text, message : Text) : async () {
    inquiryCounter += 1;
    let id = inquiryCounter.toText();
    let newInquiry : ContactInquiry = {
      id;
      name;
      phone;
      message;
    };
    contactInquiries.add(newInquiry);
  };

  // Admin only - viewing customer inquiries
  public query ({ caller }) func getAllInquiries() : async [ContactInquiry] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all inquiries");
    };
    contactInquiries.toArray();
  };

  // Public - anyone can view shop contact info
  public query func getShopContact() : async ShopContact {
    shopContact;
  };
};
