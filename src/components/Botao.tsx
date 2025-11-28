import { TouchableOpacity, Text } from "react-native";

interface BotaoProps {
  texto: string;
  onPress: () => void;
}

export default function Botao({ texto, onPress }: BotaoProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: "#2196f3",
        padding: 12,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 10,
      }}
    >
      <Text style={{ color: "#fff", fontSize: 16 }}>{texto}</Text>
    </TouchableOpacity>
  );
}
