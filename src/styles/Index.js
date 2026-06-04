import { StyleSheet, Platform, StatusBar } from "react-native";

export const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight + 10 : 10,
  },
  searchContainer: {
    flexDirection: "row",
    paddingHorizontal: 15,
    marginBottom: 15,
    alignItems: "center",
  },
  input: {
    flex: 1,
    height: 45,
    backgroundColor: "#fff",
    paddingHorizontal: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    fontSize: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    elevation: 2,
  },
  searchButton: {
    backgroundColor: "#1DB954",
    height: 45,
    width: 45,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    marginLeft: 10,
    elevation: 2,
  },
  listContainer: {
    paddingHorizontal: 15,
  },
  card: {
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 10,
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  image: {
    width: 55,
    height: 55,
    borderRadius: 6,
  },
  textContainer: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#333",
  },
  artist: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  favoriteButton: {
    padding: 5,
  },
});
