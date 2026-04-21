import { postData } from "@/services/api";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  useColorScheme,
  View,
} from "react-native";

export default function AddPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);

  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const textColor = isDark ? "#ffffff" : "#000000";
  const bgColor = isDark ? "#121212" : "#f2f4f8";
  const cardBg = isDark ? "#1e1e1e" : "#ffffff";
  const borderColor = isDark ? "#333" : "#ddd";

  const handleSubmit = () => {
    if (!title.trim() || !body.trim()) {
      Alert.alert("Oops!", "Title dan Body harus diisi!");
      return;
    }

    setLoading(true);
    postData({ title, body, userId: 1 }).then((res) => {
      setLoading(false);
      if (res.status === 201) {
        Alert.alert("Yeayyy", "Post berhasil ditambahkan", [
          { text: "OK", onPress: () => router.back() },
        ]);
      } else {
        Alert.alert("Error", "Gagal membuat post.");
      }
    }).catch(() => {
      setLoading(false);
      Alert.alert("Error", "Gagal membuat post.");
    });
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: bgColor }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={{ flex: 1, padding: 20 }}>

        <Text style={{ fontSize: 22, fontWeight: "bold", color: textColor, marginBottom: 4 }}>
          New Post
        </Text>
        <Text style={{ color: isDark ? "#aaa" : "#666", marginBottom: 24 }}>
          Isi form di bawah untuk menambahkan post baru
        </Text>


        <View style={{
          backgroundColor: cardBg,
          borderRadius: 12,
          padding: 16,
          borderWidth: 1,
          borderColor: borderColor,
          marginBottom: 24,
        }}>
          <Text style={{ color: textColor, fontWeight: "600", marginBottom: 6 }}>Title</Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="Masukkan title post..."
            placeholderTextColor={isDark ? "#666" : "#aaa"}
            style={{
              borderWidth: 1,
              borderColor: borderColor,
              borderRadius: 8,
              padding: 12,
              color: textColor,
              backgroundColor: isDark ? "#2a2a2a" : "#fafafa",
              marginBottom: 16,
            }}
          />

          <Text style={{ color: textColor, fontWeight: "600", marginBottom: 6 }}>Body</Text>
          <TextInput
            value={body}
            onChangeText={setBody}
            placeholder="Tulis isi post di sini..."
            placeholderTextColor={isDark ? "#666" : "#aaa"}
            multiline
            numberOfLines={5}
            style={{
              borderWidth: 1,
              borderColor: borderColor,
              borderRadius: 8,
              padding: 12,
              color: textColor,
              backgroundColor: isDark ? "#2a2a2a" : "#fafafa",
              textAlignVertical: "top",
              minHeight: 120,
            }}
          />
        </View>


        <Pressable
          onPress={handleSubmit}
          disabled={loading}
          style={{
            backgroundColor: loading ? "#aaa" : "#007BFF",
            padding: 14,
            borderRadius: 10,
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <Text style={{ color: "white", fontWeight: "bold", fontSize: 16 }}>
            {loading ? "Submitting..." : "Submit Post"}
          </Text>
        </Pressable>

        <Pressable
          onPress={() => router.back()}
          style={{
            backgroundColor: "transparent",
            padding: 14,
            borderRadius: 10,
            alignItems: "center",
            borderWidth: 1,
            borderColor: isDark ? "#555" : "#ccc",
          }}
        >
          <Text style={{ color: isDark ? "#aaa" : "#555", fontWeight: "bold", fontSize: 16 }}>
            Cancel
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}