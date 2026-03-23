import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";

export default function ActionLabel({ label, labelColor }) {
  return (
    <TouchableOpacity onPress={() => console.log("ACTION_CLICK")}>
      <Text style={[styles.text, { color: labelColor }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 16
  }
});
