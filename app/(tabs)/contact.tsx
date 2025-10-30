import React from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { FontAwesome6, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const friends = [
  { name: "Ái Vân", avatar: "https://i.pravatar.cc/150?img=1" },
  { name: "Ba Nam", avatar: "https://i.pravatar.cc/150?img=2" },
  { name: "Bảo Ngọc", avatar: "https://i.pravatar.cc/150?img=3" },
  { name: "Bee", avatar: "https://i.pravatar.cc/150?img=4" },
  { name: "Boss", avatar: "https://i.pravatar.cc/150?img=5" },
  { name: "Cường", avatar: "https://i.pravatar.cc/150?img=" },
];

export default function ZaloContactScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* 🔍 Thanh tìm kiếm */}
      <View className="bg-sky-500 px-3 pt-3 pb-2 flex-row items-center">
        <View className="flex-1 bg-sky-500 flex-row items-center rounded-md px-2 py-[5px]">
        <Ionicons name="search" size={25} color="#ada8a8ff" />
        <TextInput
            placeholder="Tìm bạn bè, tin nhắn..."
            placeholderTextColor="white"
            className="flex-1 ml-2 text-[13px]"
        />
        </View>
        <View className="ml-3 items-center justify-center rounded-md">
        <Ionicons name="person-add-outline" size={22} color="#ada8a8ff" />
        </View>
      </View>

      {/* 🧭 Tabs */}
      <View className="flex-row bg-gray-100 border-b border-gray-300">
        {["BẠN BÈ", "NHÓM", "OA"].map((tab, i) => (
          <TouchableOpacity
            key={i}
            className="flex-1 py-7 items-center"
          >
            <Text className="text-[13px] font-medium text-gray-600">
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>


      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 👥 Danh sách đặc biệt */}
        <View className="bg-white py-3 px-4 border-b border-gray-200">
          <TouchableOpacity className="flex-row items-center mb-3">
            <View className="w-9 h-9 bg-blue-500 rounded-xl items-center justify-center">
              <Ionicons name="people-outline" size={20} color="white" />
            </View>
            <Text className="ml-3 text-[14px] text-gray-800 font-medium">
              Lời mời kết bạn
            </Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center">
            <View className="w-9 h-9 bg-blue-500 rounded-xl items-center justify-center">
              <FontAwesome6 name="contact-book" size={20} color="white" />
            </View>
            <View className="ml-3">
              <Text className="text-[14px] text-gray-800 font-medium">
                Danh bạ máy
              </Text>
              <Text className="text-[12px] text-gray-500">
                Các liên hệ có dùng Zalo
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* ⚙️ Bộ lọc */}
        <View className="flex-row items-center gap-x-3 py-2 mt-5">
      <TouchableOpacity className="bg-gray-200 px-6 py-[6px] rounded-xl ml-7">
        <Text className="text-[12px] font-medium">Tất cả</Text>
      </TouchableOpacity>

      <TouchableOpacity className="bg-gray-100 px-6 py-[6px] rounded-xl ml-5">
        <Text className="text-gray-700 text-[12px] font-medium">
          Mới truy cập
        </Text>
      </TouchableOpacity>
    </View>


        {/* 👤 Danh sách bạn bè */}
        <View className="px-4 pt-2">
          {friends.map((item, index) => (
          <View key={item.name}>
            {/* Tên nhóm chữ cái */}
            {(index === 0 || item.name[0] !== friends[index - 1].name[0]) && (
              <Text className="ml-1 mt-3 mb-1 text-gray-400 text-[12px]">
                {item.name[0].toUpperCase()}
              </Text>
            )}
            <View className="flex-row items-center px-2 py-4">
              <Image
                source={{ uri: item.avatar }}
                className="w-10 h-10 rounded-full"
              />
              <Text className="flex-1 ml-3 text-[14px] text-gray-800">
                {item.name}
              </Text>
              <TouchableOpacity className="mx-3">
                <Ionicons name="call-outline" size={18} color="#777" />
              </TouchableOpacity>
              <TouchableOpacity>
                <Ionicons name="videocam-outline" size={20} color="#777" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
        </View>
      </ScrollView>

    </SafeAreaView>
  );
}
