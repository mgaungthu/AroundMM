// Mock @expo/vector-icons first
jest.mock('@expo/vector-icons', () => {
  const React = require('react');
  const { Text } = require('react-native');
  
  const MockIcon = ({ name, size, color, ...props }: any) => {
    return React.createElement(Text, { 
      ...props, 
      testID: `icon-${name}`,
      children: `[${name}]`
    });
  };
  
  return {
    FontAwesome: MockIcon,
    MaterialIcons: MockIcon,
    Ionicons: MockIcon,
    createIconSet: () => MockIcon,
  };
});

// Mock PhoneInput
jest.mock("@/components/register/PhoneInput", () => {
  const React = require("react");
  const { TextInput } = require("react-native");
  return {
    __esModule: true,
    default: ({ onChange }: any) => {
      return (
        <TextInput
          testID="phone-input"
          onChangeText={(v: string) =>
            onChange({
              phone: v,
              phone_code: "+66",
              country_code: "TH",
              country: "Thailand",
            })
          }
        />
      );
    },
  };
});

import React from "react";
import { render, fireEvent, waitFor, act } from "@testing-library/react-native";
import RegisterScreen from "@/screens/RegisterScreen";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/api/client";
import { Alert } from "react-native";
import { ThemeProvider } from "@/theme/ThemeProvider";

// Create stable mocks
const mockNavigate = jest.fn();
const mockMakeLogin = jest.fn();

// Create a complete mock navigation object
const mockNavigation = {
  navigate: mockNavigate,
  goBack: jest.fn(),
  addListener: jest.fn(() => jest.fn()),
  removeListener: jest.fn(),
  setOptions: jest.fn(),
  dispatch: jest.fn(),
  canGoBack: jest.fn(() => true),
  isFocused: jest.fn(() => true),
  getParent: jest.fn(),
  getState: jest.fn(),
  reset: jest.fn(),
  replace: jest.fn(),
  push: jest.fn(),
  pop: jest.fn(),
  popToTop: jest.fn(),
};

// Mock navigation properly
jest.mock("@react-navigation/native", () => {
  const actualNav = jest.requireActual("@react-navigation/native");
  return {
    ...actualNav,
    useNavigation: () => mockNavigation,
    useRoute: () => ({
      params: {},
      name: "Register",
    }),
    CommonActions: {
      navigate: jest.fn(),
    },
  };
});

// Mock AuthContext
jest.mock("@/context/AuthContext", () => ({
  useAuth: () => ({
    MakeLogin: mockMakeLogin,
  }),
}));

// Mock API
jest.mock("@/api/client", () => ({
  api: {
    post: jest.fn(),
  },
}));

// Mock Alert
jest.spyOn(Alert, "alert").mockImplementation(() => {});

const renderWithProviders = (ui: React.ReactElement) => {
  return render(<ThemeProvider>{ui}</ThemeProvider>);
};

describe("RegisterScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Reset the mock navigation calls
    mockNavigate.mockClear();
  });

  it("submits successfully and navigates", async () => {
    const mockToken = "fake-token";
    (api.post as jest.Mock).mockResolvedValue({
      data: { token: mockToken },
    });

    const { getByPlaceholderText, getByText, getByTestId } = renderWithProviders(
      <RegisterScreen />
    );

    // Fill out form
    fireEvent.changeText(getByPlaceholderText("First Name"), "John");
    fireEvent.changeText(getByPlaceholderText("Last Name"), "Doe");
    fireEvent.changeText(getByPlaceholderText("Username"), "johndoe");
    fireEvent.changeText(getByPlaceholderText("Email"), "john@example.com");
    fireEvent.changeText(getByPlaceholderText("Password"), "123456");
    fireEvent.changeText(getByPlaceholderText("Confirm Password"), "123456");
    fireEvent.changeText(getByTestId("phone-input"), "0987654321");

    // Submit with act wrapper
    await act(async () => {
      fireEvent.press(getByText("Register"));
      // Wait for any async operations
      await new Promise(resolve => setTimeout(resolve, 0));
    });

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith(
        "/register",
        expect.objectContaining({
          firstname: "John",
          lastname: "Doe",
          username: "johndoe",
          email: "john@example.com",
          password: "123456",
          password_confirmation: "123456",
        })
      );
    });

    // Check if MakeLogin was called
    expect(mockMakeLogin).toHaveBeenCalledWith("fake-token");
    
    // Check if navigation was called
    expect(mockNavigate).toHaveBeenCalledWith("AppDrawer", {
      screen: "MainTabs",
      params: { screen: "Home" },
    });
  });
});