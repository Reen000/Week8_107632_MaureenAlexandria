import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, Text, View, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getPosts } from "../../services/api";

export default function Index() {
  const [posts, setPosts] = useState<any[]>([]);
  const params = useLocalSearchParams();

  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const textColor = isDark ? "#ffffff" : "#000000";
  const cardBg = isDark ? "#1e1e1e" : "#ffffff";
  const borderColor = isDark ? "#333333" : "#dddddd";
  const bgColor = isDark ? "#121212" : "#f2f4f8";

  useFocusEffect(
    useCallback(() => {
      if (params.newTitle && params.newBody) {
        const newPost = {
          id: `local-${Date.now()}`,
          title: params.newTitle,
          body: params.newBody,
          userId: 1,
        };
        setPosts((prev) => [newPost, ...prev]);
      } else if (posts.length === 0) {
        getAllPosts();
      }
    }, [params])
  );

  const getAllPosts = () => {
    getPosts().then((res) => {
      if (res.status === 200) {
        setPosts(res.data);
      }
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bgColor }}>
      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={{ fontSize: 22, fontWeight: "bold", color: textColor, marginBottom: 4 }}>
          All Posts
        </Text>
        <Text style={{ color: isDark ? "#aaa" : "#666", marginBottom: 16 }}>
          {posts.length} posts available
        </Text>

        {posts.map((post) => (
          <Pressable
            key={post.id}
            style={{
              backgroundColor: cardBg,
              padding: 16,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: borderColor,
              marginBottom: 12,
              elevation: 2,
            }}
            onPress={() =>
              router.push({
                pathname: "/postDetail",
                params: { id: post.id, userId: post.userId },
              })
            }
          >
            <Text style={{ color: isDark ? "#aaa" : "#888", fontSize: 12, marginBottom: 4 }}>
              Post #{post.id}
            </Text>
            <Text style={{ color: textColor, fontWeight: "bold", fontSize: 15, marginBottom: 6 }}>
              {post.title}
            </Text>
            <Text style={{ color: isDark ? "#bbb" : "#555", fontSize: 13 }} numberOfLines={2}>
              {post.body}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <Pressable
        onPress={() => router.push("/addPost")}
        style={{
          position: "absolute",
          bottom: 28,
          right: 24,
          backgroundColor: "#007BFF",
          borderRadius: 50,
          paddingVertical: 14,
          paddingHorizontal: 20,
          flexDirection: "row",
          alignItems: "center",
          elevation: 6,
        }}
      >
        <Text style={{ color: "white", fontSize: 22, marginRight: 6 }}>+</Text>
        <Text style={{ color: "white", fontWeight: "bold", fontSize: 15 }}>
          Add New Post
        </Text>
      </Pressable>
    </SafeAreaView>
  );
}