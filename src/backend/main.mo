import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  type CourseId = Nat;
  type QuestionId = Nat;
  type NoticeId = Nat;
  type ScheduleId = Nat;
  type Percentage = Nat;

  // Types
  public type Course = {
    id : CourseId;
    title : Text;
    description : Text;
    scheduleInfo : Text;
  };

  module Course {
    public func compare(course1 : Course, course2 : Course) : Order.Order {
      Nat.compare(course1.id, course2.id);
    };
  };

  public type Notice = {
    id : NoticeId;
    title : Text;
    body : Text;
    createdAt : Int;
  };

  module Notice {
    public func compare(notice1 : Notice, notice2 : Notice) : Order.Order {
      Int.compare(notice1.createdAt, notice2.createdAt);
    };
  };

  public type ExamSchedule = {
    id : ScheduleId;
    title : Text;
    dateText : Text;
    description : Text;
  };

  public type Question = {
    id : QuestionId;
    courseId : CourseId;
    topic : Text;
    questionText : Text;
    option1 : Text;
    option2 : Text;
    option3 : Text;
    option4 : Text;
    correctIndex : Nat;
    explanation : Text;
  };

  module Question {
    public func compare(question1 : Question, question2 : Question) : Order.Order {
      Nat.compare(question1.id, question2.id);
    };
  };

  public type TestSession = {
    id : Nat;
    userId : Principal;
    courseId : CourseId;
    score : Percentage;
    totalQuestions : Nat;
    completedAt : Int;
  };

  module TestSession {
    public func compare(testSession1 : TestSession, testSession2 : TestSession) : Order.Order {
      Int.compare(testSession1.completedAt, testSession2.completedAt);
    };
  };

  public type UserProfile = {
    name : Text;
  };

  // State
  let courses = Map.empty<CourseId, Course>();
  let notices = Map.empty<NoticeId, Notice>();
  let schedules = Map.empty<ScheduleId, ExamSchedule>();
  let questions = Map.empty<QuestionId, Question>();
  let testSessions = Map.empty<Principal, List.List<TestSession>>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  var nextCourseId = 1;
  var nextNoticeId = 1;
  var nextScheduleId = 1;
  var nextQuestionId = 1;
  var nextTestSessionId = 1;

  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Helpers
  func getCourse(courseId : CourseId) : Course {
    switch (courses.get(courseId)) {
      case (null) { Runtime.trap("Course not found") };
      case (?course) { course };
    };
  };

  // --------------- User Profile Functions ---------------

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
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

  // --------------- CRUD Operations ---------------

  // Courses
  public shared ({ caller }) func addCourse(title : Text, description : Text, scheduleInfo : Text) : async CourseId {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add courses");
    };

    let id = nextCourseId;
    let course : Course = {
      id;
      title;
      description;
      scheduleInfo;
    };

    courses.add(id, course);
    nextCourseId += 1;
    id;
  };

  public shared ({ caller }) func updateCourse(id : CourseId, title : Text, description : Text, scheduleInfo : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update courses");
    };

    let course : Course = {
      id;
      title;
      description;
      scheduleInfo;
    };

    courses.add(id, course);
  };

  public shared ({ caller }) func deleteCourse(id : CourseId) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete courses");
    };

    if (not courses.containsKey(id)) {
      Runtime.trap("Course not found");
    };

    courses.remove(id);
  };

  public query func getAllCourses() : async [Course] {
    courses.values().toArray().sort();
  };

  // Notices
  public shared ({ caller }) func addNotice(title : Text, body : Text) : async NoticeId {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add notices");
    };

    let id = nextNoticeId;
    let notice : Notice = {
      id;
      title;
      body;
      createdAt = Time.now();
    };

    notices.add(id, notice);
    nextNoticeId += 1;
    id;
  };

  public shared ({ caller }) func deleteNotice(id : NoticeId) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete notices");
    };

    if (not notices.containsKey(id)) {
      Runtime.trap("Notice not found");
    };

    notices.remove(id);
  };

  public query func getAllNotices() : async [Notice] {
    notices.values().toArray().sort();
  };

  // Schedules
  public shared ({ caller }) func addSchedule(title : Text, dateText : Text, description : Text) : async ScheduleId {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add schedules");
    };

    let id = nextScheduleId;
    let schedule : ExamSchedule = {
      id;
      title;
      dateText;
      description;
    };

    schedules.add(id, schedule);
    nextScheduleId += 1;
    id;
  };

  public shared ({ caller }) func deleteSchedule(id : ScheduleId) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete schedules");
    };

    if (not schedules.containsKey(id)) {
      Runtime.trap("Schedule not found");
    };

    schedules.remove(id);
  };

  public query func getAllSchedules() : async [ExamSchedule] {
    schedules.values().toArray();
  };

  // Questions
  public shared ({ caller }) func addQuestion(
    courseId : CourseId,
    topic : Text,
    questionText : Text,
    option1 : Text,
    option2 : Text,
    option3 : Text,
    option4 : Text,
    correctIndex : Nat,
    explanation : Text,
  ) : async QuestionId {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add questions");
    };

    let id = nextQuestionId;
    let question : Question = {
      id;
      courseId;
      topic;
      questionText;
      option1;
      option2;
      option3;
      option4;
      correctIndex;
      explanation;
    };

    questions.add(id, question);
    nextQuestionId += 1;
    id;
  };

  public shared ({ caller }) func deleteQuestion(id : QuestionId) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete questions");
    };

    if (not questions.containsKey(id)) {
      Runtime.trap("Question not found");
    };

    questions.remove(id);
  };

  public query func getQuestionsByCourse(courseId : CourseId) : async [Question] {
    questions.values().toArray().filter(func(q) { q.courseId == courseId }).sort();
  };

  // ------------- Test Functionality -------------

  public shared ({ caller }) func submitTestAnswers(
    courseId : CourseId,
    chosenOptions : [Nat],
  ) : async { score : Percentage; totalQuestions : Nat } {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit tests");
    };

    let courseQuestions = questions.values().toArray().filter(func(q) { q.courseId == courseId });
    if (courseQuestions.size() != chosenOptions.size()) {
      Runtime.trap("Invalid number of answers");
    };

    var correctAnswers = 0;
    for (i in Nat.range(0, courseQuestions.size())) {
      if (chosenOptions[i] == courseQuestions[i].correctIndex) {
        correctAnswers += 1;
      };
    };

    let score = if (courseQuestions.size() > 0) {
      (correctAnswers * 100) / courseQuestions.size();
    } else {
      0;
    };

    let testSession : TestSession = {
      id = nextTestSessionId;
      userId = caller;
      courseId;
      score;
      totalQuestions = courseQuestions.size();
      completedAt = Time.now();
    };

    let userSessions = switch (testSessions.get(caller)) {
      case (null) { List.empty<TestSession>() };
      case (?sessions) { sessions };
    };
    userSessions.add(testSession);
    testSessions.add(caller, userSessions);

    nextTestSessionId += 1;

    {
      score;
      totalQuestions = courseQuestions.size();
    };
  };

  public query ({ caller }) func getTestHistory() : async [TestSession] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view test history");
    };

    switch (testSessions.get(caller)) {
      case (null) { [] };
      case (?sessions) { sessions.toArray().sort() };
    };
  };

  // --------------- Initial Seed Data ---------------

  public shared ({ caller }) func initializeIfNeeded() : async Text {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can initialize data");
    };

    if (not courses.isEmpty()) {
      Runtime.trap("Already initialized");
    };

    // Courses
    let courseTitles = [
      "Customs Law Basics",
      "Import/Export Procedures",
      "Trade Compliance Regulations",
    ];
    let courseDescriptions = [
      "Fundamental concepts and principles of customs law",
      "Step-by-step process for import/export operations",
      "Key regulations and compliance requirements for traders",
    ];
    let scheduleInfos = [
      "Spring 2024, 8 weeks",
      "Summer 2024, 6 weeks",
      "Fall 2024, 10 weeks",
    ];

    for (i in Nat.range(0, courseTitles.size())) {
      let id = nextCourseId;
      let course : Course = {
        id;
        title = courseTitles[i];
        description = courseDescriptions[i];
        scheduleInfo = scheduleInfos[i];
      };
      courses.add(id, course);
      nextCourseId += 1;
    };

    // Notices
    let notice1 : Notice = {
      id = nextNoticeId;
      title = "Welcome to the Portal";
      body = "Stay updated with the latest courses, schedules, and exam information.";
      createdAt = Time.now();
    };
    notices.add(nextNoticeId, notice1);
    nextNoticeId += 1;

    let notice2 : Notice = {
      id = nextNoticeId;
      title = "New Courses Available";
      body = "Check out our expanded catalog for customs law education.";
      createdAt = Time.now();
    };
    notices.add(nextNoticeId, notice2);
    nextNoticeId += 1;

    // Schedules
    let schedule1 : ExamSchedule = {
      id = nextScheduleId;
      title = "Spring Semester Exams";
      dateText = "April 15-18, 2024";
      description = "Exam period for core courses";
    };
    schedules.add(nextScheduleId, schedule1);
    nextScheduleId += 1;

    let schedule2 : ExamSchedule = {
      id = nextScheduleId;
      title = "Mid-Term Assessments";
      dateText = "June 1-3, 2024";
      description = "Mid-term evaluations for all ongoing programs";
    };
    schedules.add(nextScheduleId, schedule2);
    nextScheduleId += 1;

    // QUESTIONS
    for (courseIndex in Nat.range(0, 3)) {
      let courseId = courseIndex + 1;
      for (j in Nat.range(0, 5)) {
        let questionId = nextQuestionId;
        let question : Question = {
          id = questionId;
          courseId;
          topic = "Topic " # (j + 1).toText();
          questionText = "Sample question " # (questionId.toText());
          option1 = "Option 1";
          option2 = "Option 2";
          option3 = "Option 3";
          option4 = "Option 4";
          correctIndex = questionId % 4;
          explanation = "Detailed explanation for question " # (questionId.toText());
        };
        questions.add(questionId, question);
        nextQuestionId += 1;
      };
    };

    "Initialization successful";
  };
};
