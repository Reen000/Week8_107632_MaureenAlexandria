import { getPostDetail, getUserDetail, getComments } from "@/services/api";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, View, useColorScheme } from "react-native";

export default function PostDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { userId } = useLocalSearchParams<{ userId: string }>();

  const [user, setUser] = useState<any>(null);
  const [post, setPost] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);

  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const textColor = isDark ? "#ffffff" : "#000000";
  const subTextColor = isDark ? "#aaaaaa" : "#666666";
  const cardBg = isDark ? "#1e1e1e" : "#f9f9f9";
  const borderColor = isDark ? "#333333" : "#dddddd";

  useEffect(() => {
    if (id) {
      getPostDetailData();
      getUserData();
      getCommentsData();
    }
  }, []);

  const getUserData = () => {
    getUserDetail(Number(userId)).then((res) => {
      if (res.status === 200) setUser(res.data);
    });
  };

  const getPostDetailData = () => {
    getPostDetail(Number(id)).then((res) => {
      if (res.status === 200) setPost(res.data);
    });
  };

  const getCommentsData = () => {
    getComments(Number(id)).then((res) => {
      if (res.status === 200) setComments(res.data);
    });
  };

  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>

      <View style={{ marginBottom: 20 }}>
        <Text style={{ textAlign: "center", fontWeight: "bold", fontSize: 20, color: textColor, marginBottom: 8 }}>
          {post?.title}
        </Text>
        <Text style={{ color: textColor, fontSize: 16, lineHeight: 24 }}>{post?.body}</Text>
      </View>


      <View style={{ backgroundColor: cardBg, padding: 16, borderRadius: 8, marginBottom: 20, borderWidth: 1, borderColor }}>
        <Text style={{ fontWeight: "bold", fontSize: 16, color: textColor, marginBottom: 8 }}>Posted By</Text>
        <Text style={{ color: textColor }}>Username: {user?.name}</Text>
        <Text style={{ color: textColor }}>Email: {user?.email}</Text>
      </View>


      <View style={{ marginTop: 10, paddingBottom: 40 }}>
        <Text style={{ fontWeight: "bold", fontSize: 18, marginBottom: 12, color: textColor }}>
          Comments ({comments.length})
        </Text>
        {comments.map((comment) => (
          <View
            key={comment.id}
            style={{
              backgroundColor: cardBg,
              borderWidth: 1,
              borderColor: borderColor,
              borderRadius: 8,
              padding: 12,
              marginBottom: 10,
            }}
          >
            <Text style={{ fontWeight: "bold", color: textColor, fontSize: 14 }}>{comment.name}</Text>
            <Text style={{ color: subTextColor, fontSize: 12, marginBottom: 6 }}>{comment.email}</Text>
            <Text style={{ color: textColor, fontSize: 13, lineHeight: 18 }}>{comment.body}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}