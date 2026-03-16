import React from "react";
import { colors } from "../constants/colors";
import { StyleSheet, TextInput, TextInputProps } from "react-native";

type CustomTextFieldProps = Omit<TextInputProps, "onChangeText" | "value"> & {
  value: string;
  onChangeText: (text: string) => void;
};

export function CustomTextField({
  value,
  onChangeText,
  style,
  ...textInputProps
}: CustomTextFieldProps) {
  const handleChangeText = (text: string) => {
    onChangeText(text.replace(/[\r\n]+/g, " "));
  };

  return (
    <TextInput
      value={value}
      onChangeText={handleChangeText}
      placeholder="type what you want"
      placeholderTextColor="#8b8b95"
      style={[styles.input, style]}
      multiline={false}
      numberOfLines={1}
      returnKeyType="done"
      blurOnSubmit
      {...textInputProps}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    color: colors.white,
    fontSize: 16,
    borderWidth: 1,
    borderColor: colors.borderAlt,
    marginBottom: 14,
    height: 50,
  },
});