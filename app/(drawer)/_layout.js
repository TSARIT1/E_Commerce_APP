// import { Stack } from "expo-router";

// export default function RootLayout() {
//   return <Stack screenOptions={{ headerShown: false }} />;
// }


import { Drawer } from "expo-router/drawer";

export default function RootLayout() {
  return (
    <Drawer screenOptions={{ headerShown: true }}>
     
      <Drawer.Screen
        name="(tabs)"
        options={{ title: "Home" }}
      />

   
      <Drawer.Screen
        name="(sidebar)/category"
        options={{ title: "Category" }}
      />
      
      
       <Drawer.Screen
        name="(sidebar)/Wishlist"
        options={{ title: "Wishlist" }}
      />
      <Drawer.Screen
        name="(sidebar)/HelpCenter"
        options={{ title :"Helpcenter"}}
      />
      <Drawer.Screen
        name="(sidebar)/PaymentMethods"
        options={{ title :"PaymentMethods"}}
      />
      <Drawer.Screen
        name="(sidebar)/Cart"
        options={{ title :"Cart"}}
      />
      
      <Drawer.Screen
        name="(sidebar)/Addresses"
        options={{ title :"Addresses"}}
      />
       <Drawer.Screen
        name="(sidebar)/logout"
        options={{ title: "Logout" }}
      />
      <Drawer.Screen
        name="(sidebar)/setting"
        options={{ title: "Settings" }}
      />
       <Drawer.Screen
        name="(sidebar)/OrderTracking"
        options={{ title: "OrderTracking" }}
      />
      <Drawer.Screen
        name="(sidebar)/CreateAccount"
        options={{ title: "CreateAccount" }}
      />


      
      <Drawer.Screen
        name="ProductDetails"
        options={{ drawerItemStyle: { display: "none" } }}
      />
     
      <Drawer.Screen
        name="App"
        options={{ drawerItemStyle: { display: "none" } }}
      />
      
      <Drawer.Screen
        name="Electronic"
        options={{ drawerItemStyle: { display: "none" } }}
      />

      <Drawer.Screen
        name="Fashion"
        options={{ drawerItemStyle: { display: "none" } }}
      />

    </Drawer>
    
  );
}




