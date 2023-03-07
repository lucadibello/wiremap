import React from "react";
import { Button, Text, Select, Checkbox, Flex } from "@chakra-ui/react";
import { Link } from "react-router-dom";

interface SettingsPageState {
  language: string;
  currency: string;
  timezone: string;
  notifications: boolean;
  emailNotifications: boolean;
}

const SettingsPage: React.FC = () => {
  const [state, setState] = React.useState<SettingsPageState>({
    language: "",
    currency: "",
    timezone: "",
    notifications: false,
    emailNotifications: false,
  });

  const handleChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    setState({
      ...state,
    });
  };

  const handleCheckbox = (event: React.ChangeEvent<HTMLInputElement>) => {
    setState({
      ...state,
      [event.target.name]: event.target.checked,
    });
  };

  const { language, currency, timezone, notifications, emailNotifications } =
    state;

  return (
    <Flex w="100vw" h="100vh" flexDir="column" align="center" justify="center">
      <Text fontSize="2xl" fontWeight="bold" mb="4">
        Settings Page
      </Text>
      <Flex flexDir="column" align="center" justify="center">
        <Select value={language} name="language" onChange={handleChange}>
          <option value="en">English</option>
          <option value="es">Spanish</option>
          <option value="fr">French</option>
        </Select>
        <Select value={currency} name="currency" onChange={handleChange}>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
        </Select>
        <Select value={timezone} name="timezone" onChange={handleChange}>
          <option value="EST">Eastern</option>
          <option value="CST">Central</option>
          <option value="MST">Mountain</option>
        </Select>
        <Checkbox
          name="notifications"
          checked={notifications}
          onChange={handleCheckbox}
        >
          Enable Notifications
        </Checkbox>
        <Checkbox
          name="emailNotifications"
          checked={emailNotifications}
          onChange={handleCheckbox}
        >
          Enable Email Notifications
        </Checkbox>
      </Flex>
      <Link to="/">
        <Button>Back</Button>
      </Link>
    </Flex>
  );
};

export default SettingsPage;
