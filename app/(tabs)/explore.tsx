import React from "react";
import { View, Text, TextInput, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons, MaterialIcons, FontAwesome5, MaterialCommunityIcons, FontAwesome, FontAwesome6 } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ZaloHomeScreen() {
  const utilities = [
    { name: "Shop", icon: <Ionicons name="cart-outline" size={24} color="red" /> },
    { name: "Home & Car", icon: <Ionicons name="car-outline" size={24} color="blue" /> },
    { name: "Sticker", icon: <MaterialIcons name="emoji-emotions" size={24} color="purple" /> },
    { name: "eGovernment", icon: <Ionicons name="business-outline" size={24} color="pink" /> },
    { name: "Ví ZaloPay", icon: <FontAwesome5 name="wallet" size={20} color="#38bdf8" /> },
    { name: "Nạp tiền ĐT", icon: <Ionicons name="phone-portrait-outline" size={24} color="#38bdf8" /> },
    { name: "Trả Hóa Đơn", icon: <MaterialCommunityIcons name="file-document-outline" size={24} color="orange" /> },
    { name: "Fiza", icon: <MaterialIcons name="app-registration" size={24} color="#38bdf8" /> },
    { name: "Tích lũy", icon: <FontAwesome6 name="award" size={24} color="orange" /> },
    { name: "Mini Apps", icon: <Ionicons name="apps-outline" size={24} color="#38bdf8" /> },
  ];

  const foods = [
    {name: "Gần bạn", icon: <Ionicons name="location-outline" size={24} color="#26576cff" />},
    {name: "Thực phẩm", icon: <FontAwesome name="shopping-bag" size={24} color="orange" />},
    {name: "Đồ ăn vặt", icon: <MaterialIcons name="fastfood" size={24} color="green" />},
    {name: "Đặc sản", icon: <MaterialCommunityIcons name="medal-outline" size={24} color="orange" />},
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f3f4f6" }}>
        <ScrollView className="flex-1 bg-gray-200">
        {/* 🔍 Thanh tìm kiếm */}
        <View className="bg-sky-500 px-3 pt-3 pb-2 flex-row items-center">
            <View className="flex-1 bg-sky-500 flex-row items-center rounded-md px-2 py-[5px]">
            <Ionicons name="search" size={25} color="#ada8a8ff" />
            <TextInput
                placeholder="Tìm kiếm"
                placeholderTextColor="white"
                className="flex-1 ml-2 text-[13px]"
            />
            </View>
            <View className="ml-3 items-center justify-center rounded-md">
            <Ionicons name="grid-outline" size={25} color="#ada8a8ff" />
            </View>
        </View>

        {/* 🧩 Tiện ích cho bạn */}
        <View className="bg-white mt-[2px] p-4">
            <Text className="text-gray-800 text-[14px] font-semibold mb-3">
            Tiện ích cho bạn
            </Text>
            <View className="flex-row flex-wrap justify-start">
                {utilities.map((item, i) => (
                    <View
                    key={i}
                    className="w-[23%] items-center mb-4 mr-[2%]" 
                    >
                    <View className="w-12 h-12 bg-sky-100 rounded-full mb-1 items-center justify-center shadow-sm">
                        {item.icon}
                    </View>
                    <Text className="text-[12px] text-center text-gray-700">{item.name}</Text>
                    </View>
                ))}
            </View>
        </View>

        {/* 🎟️ Dò vé số */}
        <View className="bg-white mt-3 p-4">
            <View className="flex-row items-center mb-6">
            <View className="w-2 h-2 bg-red-500 rounded-full mr-2" />
            <Text className="text-orange-500 text-[14px] font-semibold">Dò vé số</Text>
            <Text className="text-gray-400 text-[12px] ml-7">. Miền Nam</Text>
            </View>

            <View className="bg-amber-50 border border-amber-100 rounded-xl p-3">
            <View className="flex-row items-center mb-3 gap-3">
                <Text className="text-orange-600 text-[13px] mb-2 font-medium">
                🔥 Xem chi tiết kết quả hôm nay
                </Text>
                <FontAwesome name="angle-right" size={16} color="gray" />

            </View>
            
            {[
                { name: "Đà Lạt", code: "440765" },
                { name: "Tiền Giang", code: "864379" },
                { name: "Kiên Giang", code: "556519" },
                ].map((item, i, arr) => (
                <View
                    key={i}
                    className={`flex-row justify-between items-center py-[11px] ${
                    i !== arr.length - 1 ? "border-b border-yellow-100" : ""
                    }`}
                >
                    <Text className="text-[13px] text-gray-700">{item.name}</Text>
                    <Text className="text-[14px] font-bold text-rose-600">
                    {item.code}
                    </Text>
                </View>
            ))}

            

            <View className="flex-row mt-3 bg-yellow-100 px-3 py-4 rounded-md justify-between">
                <TouchableOpacity>
                <Text className="text-center text-amber-700 text-[13px] font-medium">
                    Dò kết quả xổ số hằng ngày
                </Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-row item-center gap-2">
                    <Text className="text-center text-yellow-600 text-[13px] font-medium">
                        Dò ngay
                    </Text>
                    <FontAwesome name="angle-right" size={16} color="gray" />
                </TouchableOpacity>
            </View>
            </View>
        </View>

        {/* 🍜 Món ngon gần bạn */}
        <View className="bg-white mt-8 p-4">
            <Text className="text-gray-800 text-[14px] font-semibold mb-3">
            Món ngon gần bạn trên Zalo Connect
            </Text>

            <View className="bg-gray-100 rounded-2xl p-3">
            <View className="flex-row items-center bg-white px-3 py-[4px] rounded-full mb-3">
                <Ionicons name="search" size={18} color="#888" />
                <TextInput
                placeholder="Mật ong"
                placeholderTextColor="#888"
                className="ml-2 flex-1 text-[13px]"
                />
            </View>

            <View className="flex-row justify-between">
                {foods.map((item, i) => (
                    <View
                    key={i}
                    className="w-[23%] items-center mb-4 mr-[2%]" 
                    >
                    <View className="w-12 h-12 bg-sky-100 rounded-full mb-1 items-center justify-center shadow-sm">
                        {item.icon}
                    </View>
                    <Text className="text-[12px] text-center text-gray-700">{item.name}</Text>
                    </View>
                ))}
            </View>
            </View>
        </View>
        </ScrollView>
    </SafeAreaView>
  );
}
