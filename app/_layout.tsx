import { Stack, Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="test"
        options={{
          title: 'test'
        }}
      />
         <Tabs.Screen
        name="index"
        options={{
          title: 'index'
        }}
      />
    </Tabs>
  );
}
