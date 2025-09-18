// import React from "react";
import { Text, View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Label } from "@react-navigation/elements";
import React, {useState} from "react";


// const SERVER_URL = "https://vercel.com/john-pauls-projects-18d70d0b/magculang-class-management"
const SERVER_URL = "https://bsit-4a-classmanagement.vervel.app/users";

export default function Index() {

  const [lastName, setLastName] = useState(``);
  const [firstName, setFirstName] = useState(``);
  const [section, setSection] = useState(``);
  const [status, setStatus] = useState(``);
  const [message, setMessage] = useState(``);

  // local test
  const [setlocallastName, setlocalLastName] = useState(``);
  const [setlocalfirstName, setlocalFirstName] = useState(``);
  const [setlocalsection, setlocalSection] = useState(``);
  const [setlocalstatus, setlocalStatus] = useState(``);


  const handlePresent = async()=>{setMessage("Submitting attendance...");
    
    setlocalLastName(lastName);
    setlocalFirstName(firstName);
    setlocalSection(section);
    setlocalStatus("Present");

    try{
      const response = await fetch(SERVER_URL, {
        method: "POST",
        headers: {
          "Content-Type":"application/json",
        },
        body:JSON.stringify({
          firstName:firstName,
          lastName:lastName,
          section:section,
          status:"present",
        }),
      });
    }
    catch(error){
      console.error("you have failed to submit attendance hahaha", error);
      setMessage("failed to submit: ${error.message}");
    };
  };


  const handleAbsent = async()=>{setMessage("Submitting attendance...");
    setlocalLastName(lastName);
    setlocalFirstName(firstName);
    setlocalSection(section);
    setlocalStatus("Absent");
  };


  return (
    <View style={styles.screen}>
      <View style={styles.formContainer}>

        <Label style={styles.label}>Lastname:</Label>
        <TextInput style={styles.input} value={lastName} onChangeText={setLastName} placeholder="Enter Lastname" />

        <Label style={styles.label}>Firstname:</Label>
        <TextInput style={styles.input} value={firstName} onChangeText={setFirstName} placeholder="Enter Firstname" />

        <Label style={styles.label}>Section:</Label>
        <TextInput style={styles.input} value={section} onChangeText={setSection} placeholder="Enter Section" />



        <Text style={{color:'#333'}}>
          {`Lastname: ${setlocallastName} Firstname: ${setlocalfirstName} Section: ${setlocalsection} Status: ${setlocalstatus}`}
        </Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.buttonPres} onPress={handlePresent}>
            <Label style={styles.buttonText}>Present</Label>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonAbs} onPress={handleAbsent}>
            <Label style={styles.buttonTextAbs}>Absent</Label>
          </TouchableOpacity>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0B192C",
  },
  formContainer: {
    width: 300,
    padding: 20,
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    textAlign: "left",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
    color: "#333",
    fontSize: 16,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  buttonPres: {
    flex: 1,
    backgroundColor: "#021526",
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: "center",
    marginHorizontal: 5,
  },
  buttonAbs: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#7F8CAA",
    // backgroundColor: "#7F8CAA",
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: "center",
    marginHorizontal: 5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
  },
  buttonTextAbs: {
    color: "#021526",
    fontWeight: "400",
    fontSize: 16,
  },
});
