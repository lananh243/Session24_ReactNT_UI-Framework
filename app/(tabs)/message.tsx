import React from "react";
import { View, Text, TextInput, FlatList, Image, TouchableOpacity } from "react-native";
import { FontAwesome5, FontAwesome6, Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const messages = [
  {
    id: 1,
    name: "Media Box",
    message: "Zing MP3: [APP] Hãy để KAKA khai...",
    time: "N",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEA0P0mTQG-Ru5M5tov9YxDUD5uHr_PzsnWA&s",
  },
  {
    id: 2,
    name: "Thời Tiết",
    message: "🌤️ Chất lượng không khí Sài Gòn ở...",
    time: "5 giờ",
    image: "https://play-lh.googleusercontent.com/hJoL2Y_IhivFnzILXp31iU_qnLomVnBzJGFnD2q2BARcHEYCbh9gqDqwMjZU6YKFL9c",
  },
  {
    id: 3,
    name: "Cộng đồng Game Online",
    message: "⭐ Thư Giãn Sảng Khoái Cùng Crazy...",
    time: "T4",
    image: "https://img.lovepik.com/png/20231115/video-game-controller-clipart-video-game-controller-with-splashes-of_599270_wh860.png",
  },
  {
    id: 4,
    name: "ZaloPay",
    message: "Bạn có voucher Hóa đơn! Giảm 50K...",
    time: "T2",
    image: "https://cdn.haitrieu.com/wp-content/uploads/2022/10/Logo-ZaloPay-Square.png",
  },
  {
    id: 5,
    name: "Zalo Sticker",
    message: "ỦA ĐANG CHƠI DZUI TỰ NHIÊN KHỊA?...",
    time: "T2",
    image: "https://hoanghamobile.com/tin-tuc/wp-content/uploads/2024/07/anh-mat-cuoi.jpg",
  },
];

export default function MessageListScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header Search */}
        <View className="bg-sky-500 px-3 pt-3 pb-2 flex-row items-center">
            <View className="flex-1 bg-sky-500 flex-row items-center rounded-md px-2 py-[5px]">
            <Ionicons name="search" size={25} color="#ada8a8ff" />
            <TextInput
                placeholder="Tìm kiếm"
                placeholderTextColor="white"
                className="flex-1 ml-2 text-[13px]"
            />
            </View>
            <View className="flex-row gap-3 ml-3 items-center justify-center rounded-md">
                <Ionicons name="grid-outline" size={25} color="#ada8a8ff" />
                <FontAwesome6 name="add" size={23} color="#ada8a8ff" />
            </View>
        </View>

      {/* Pinned */}
      <View className="flex-row items-center bg-gray-100 px-3 py-4 border-b border-gray-200">
        <Image
          source={{ uri: "https://i0.wp.com/help.zalo.me/wp-content/uploads/2023/08/z4650065944256_2971e71cc06a5cfcb0aef41782e5f30e.jpg?fit=512%2C512&ssl=1" }}
          className="w-10 h-10 rounded-full mr-3"
        />
        <View className="flex-1">
          <Text className="font-semibold text-[14px] text-gray-800">Cloud của tôi</Text>
          <Text className="text-[12px] text-gray-500">Cuộc trò chuyện này đang được ghim</Text>
        </View>
        <FontAwesome5 name="pencil-alt" size={18} color="gray" />
      </View>

      {/* Message list */}
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity className="flex-row items-center px-3 py-3 border-b border-gray-100">
            <Image source={{ uri: item.image }} className="w-12 h-12 rounded-full mr-3" />
            <View className="flex-1">
              <Text className="font-semibold text-[14px] text-gray-900">{item.name}</Text>
              <Text className="text-[12px] text-gray-500" numberOfLines={1}>
                {item.message}
              </Text>
            </View>
            <View className="items-end">
              <Text className="text-[11px] text-gray-500 mb-1">{item.time}</Text>
              <View className="w-5 h-5 bg-red-500 rounded-full items-center justify-center">
                <Text className="text-white text-[10px] font-bold">N</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
