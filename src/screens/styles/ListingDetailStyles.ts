import { StyleSheet } from "react-native";

export const listingDetailStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  headerImage: {
    width: "100%",
    height: 220,
    justifyContent: "flex-end",
  },
  headerOverlay: {
    backgroundColor: "rgba(0,0,0,0.35)",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    color: "white",
    fontSize: 22,
    fontWeight: "800",
  },
  headerMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 6,
  },
  chipRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 10,
  },
  body: {
    padding: 16,
  },
  mapPlaceholder: {
    marginTop: 12,
    height: 160,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  mapPlaceholderText: {
    marginTop: 6,
  },
  productCard: {
    width: 220,
    overflow: "hidden",
  },
  productImage: {
    width: "100%",
    height: 120,
  },
  productBody: {
    padding: 10,
    gap: 4,
  },
  reviewItem: {
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  reviewUserRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  reviewCommentRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 4,
  },
  footerRow: {
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
});