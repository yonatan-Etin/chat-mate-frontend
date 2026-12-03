import ConversationModel from "@/modules/chat/models/ConversationModel";

class HistoryModel {
  readonly conversations: ConversationModel[] = [
    new ConversationModel("project-ideas", "רעיונות לפרויקט", "14:32"),
    new ConversationModel("study-tips", "טיפים ללימודים", "אתמול"),
    new ConversationModel("general-chat", "שיחה כללית", "יום ב׳"),
  ];
}

export const historyModel = new HistoryModel();
