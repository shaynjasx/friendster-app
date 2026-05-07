import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  useEffect,
  useState,
} from "react";
import {
  Alert,
  FlatList,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

import {
  CameraView,
  useCameraPermissions
} from "expo-camera";
import * as ImagePicker from "expo-image-picker";
export default function HomeScreen() {

  // ======================================================
  // STATES
  // ======================================================

  const [posts, setPosts] =
    useState<any[]>([]);

  const [stories, setStories] =
    useState<any[]>([]);

  const [modalVisible, setModalVisible] =
    useState(false);

  const [caption, setCaption] =
    useState("");

  const [selectedImage, setSelectedImage] =
    useState("");

  const [visibility, setVisibility] =
    useState("Everyone");

  const [showDropdown, setShowDropdown] =
    useState(false);

  const [currentUser, setCurrentUser] =
    useState<any>(null);

  // ======================================================
  // LOAD USER
  // ======================================================

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const storedUser =
        await AsyncStorage.getItem(
          "currentUser"
        );

      if (storedUser) {
        setCurrentUser(
          JSON.parse(storedUser)
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  // ======================================================
  // CREATE POST
  // ======================================================

  const handleCreatePost = () => {
    if (!caption && !selectedImage) {
      Alert.alert(
        "Empty Post",
        "Add text or image."
      );

      return;
    }

    const newPost = {
      id: Date.now(),

      name:
        currentUser?.name ||
        "Anonymous User",

      text: caption,

      image: selectedImage,

      visibility,
    };

    setPosts([newPost, ...posts]);

    setCaption("");
    setSelectedImage("");

    setModalVisible(false);
  };

  // ======================================================
  // PICK IMAGE
  // ======================================================

  const pickImage = async () => {

    const result =
      await ImagePicker.launchImageLibraryAsync(
        {
          mediaTypes:
            ImagePicker.MediaTypeOptions.Images,

          quality: 1,
        }
      );

    if (!result.canceled) {
      setSelectedImage(
        result.assets[0].uri
      );
    }
  };

  // ======================================================
// CAMERA + STORY STATES
// ======================================================
const [cameraRef, setCameraRef] =
  useState<any>(null);
const [
  cameraVisible,
  setCameraVisible,
] = useState(false);

const [
  storyEditorVisible,
  setStoryEditorVisible,
] = useState(false);

const [storyPreview, setStoryPreview] =
  useState<any>(null);

const [storyText, setStoryText] =
  useState("");

const [
  storyLocation,
  setStoryLocation,
] = useState("");

const [storyMusic, setStoryMusic] =
  useState("");

const [type, setType] =
  useState<"front" | "back">(
    "back"
  );



const [permission, requestPermission] =
  useCameraPermissions();

// ======================================================
// OPEN STORY CAMERA
// ======================================================

const handleStory = async () => {

  if (!permission?.granted) {
    await requestPermission();
  }

  setCameraVisible(true);
};

// ======================================================
// TAKE PHOTO
// ======================================================

const takePhoto = async () => {

  if (!cameraRef) return;

  const photo =
  await cameraRef.takePictureAsync({
    quality: 1,
    skipProcessing: false,
  });

  setStoryPreview({
  uri: photo.uri,
});

  setCameraVisible(false);

  setStoryEditorVisible(true);
};

// ======================================================
// PICK FROM GALLERY
// ======================================================

const pickStoryFromGallery =
  async () => {

    const result =
      await ImagePicker.launchImageLibraryAsync(
        {
          mediaTypes:
            ImagePicker.MediaTypeOptions.Images,

          quality: 1,
        }
      );

    if (!result.canceled) {

      setStoryPreview(
        result.assets[0]
      );

      setCameraVisible(false);

      setStoryEditorVisible(true);
    }
  };

// ======================================================
// POST STORY
// ======================================================

const handlePostStory = () => {

  if (!storyPreview) return;

  const newStory = {
    id: Date.now(),

    uri: storyPreview.uri,

    text: storyText,

    location: storyLocation,

    music: storyMusic,

    user:
      currentUser?.name || "You",
  };

  setStories([
    newStory,
    ...stories,
  ]);

  // RESET
  setStoryEditorVisible(false);

  setStoryPreview(null);

  setStoryText("");

  setStoryLocation("");

  setStoryMusic("");
};
  // ======================================================
  // UI
  // ======================================================

  return (
    <View style={styles.container}>

      {/* ======================================================
          HEADER
      ====================================================== */}

      <View style={styles.header}>

        <Text style={styles.logo}>
          friendster
        </Text>

        <View style={styles.headerRight}>

          <TouchableOpacity>
            <Ionicons
              name="heart-outline"
              size={26}
              color="#111827"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={{ marginLeft: 18 }}
          >
            <Ionicons
              name="paper-plane-outline"
              size={26}
              color="#111827"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.profileButton}
          >
            <Text
              style={
                styles.profileLetter
              }
            >
              {currentUser?.name
                ? currentUser.name
                    .charAt(0)
                    .toUpperCase()
                : "A"}
            </Text>
          </TouchableOpacity>

        </View>
      </View>

      {/* ======================================================
          STORIES
      ====================================================== */}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={
          false
        }
        style={styles.storyContainer}
      >

        {/* YOUR STORY */}
        <TouchableOpacity
          style={styles.storyCard}
          onPress={handleStory}
        >

          <View
            style={
              styles.yourStoryWrapper
            }
          >
            <View
              style={
                styles.yourStoryInner
              }
            >
              <Text
                style={styles.plusStory}
              >
                +
              </Text>
            </View>
          </View>

          <Text style={styles.storyName}>
            Your Story
          </Text>

        </TouchableOpacity>

        {/* STORIES */}
        {stories.map((story) => (

          <TouchableOpacity
            key={story.id}
            style={styles.storyCard}
          >

            <Image
              source={{
                uri: story.uri,
              }}
              style={styles.storyImage}
            />

            <Text
              style={styles.storyName}
            >
              {story.user}
            </Text>

          </TouchableOpacity>

        ))}
      </ScrollView>

      {/* ======================================================
          EMPTY FEED
      ====================================================== */}

      {posts.length === 0 ? (

        <View style={styles.empty}>

          <Text style={styles.emptyEmoji}>
            💖
          </Text>

          <Text style={styles.emptyTitle}>
            Welcome to Friendster 2.0
          </Text>

          <Text
            style={styles.emptyText}
          >
            Your feed is empty right now.
          </Text>

        </View>

      ) : (

        // ======================================================
        // POSTS
        // ======================================================

        <FlatList
          data={posts}
          keyExtractor={(item) =>
            item.id.toString()
          }
          renderItem={({ item }) => (

            <View style={styles.post}>

              <Text
                style={styles.postUser}
              >
                {item.name}
              </Text>

              <Text
                style={
                  styles.postVisibility
                }
              >
                {item.visibility}
              </Text>

              {item.text ? (
                <Text
                  style={
                    styles.postText
                  }
                >
                  {item.text}
                </Text>
              ) : null}

              {item.image ? (
                <Image
                  source={{
                    uri: item.image,
                  }}
                  style={
                    styles.postImage
                  }
                />
              ) : null}

            </View>
          )}
        />
      )}

      {/* ======================================================
          FAB BUTTON
      ====================================================== */}

      <TouchableOpacity
        style={styles.fab}
        onPress={() =>
          setModalVisible(true)
        }
      >
        <Ionicons
          name="add"
          size={34}
          color="white"
        />
      </TouchableOpacity>
{/* ======================================================
    STORY CAMERA
====================================================== */}

<Modal
  visible={cameraVisible}
  animationType="slide"
  transparent={false}
  onRequestClose={() =>
    setCameraVisible(false)
  }
>
  <View
    style={{
      flex: 1,
      backgroundColor: "black",
      justifyContent: "center",
      alignItems: "center",
    }}
  >

    {/* CLOSE */}
    <TouchableOpacity
      style={{
        position: "absolute",
        top: 60,
        left: 24,
        zIndex: 10,
      }}
     onPress={() => {

  setStoryEditorVisible(false);

  setStoryPreview(null);

}}
    >
      <Ionicons
        name="close"
        size={34}
        color="white"
      />
    </TouchableOpacity>

    {/* REAL CAMERA PREVIEW */}
<CameraView
  ref={(ref) => {
    if (ref) {
      setCameraRef(ref);
    }
  }}
  key={type}
  style={{
    position: "absolute",
    width: "100%",
    height: "100%",
  }}
  facing={type}
/>

    {/* BOTTOM BUTTONS */}
    <View
      style={{
        position: "absolute",
        bottom: 70,
        width: "100%",
        flexDirection: "row",
        justifyContent:
          "space-evenly",
        alignItems: "center",
      }}
    >

      {/* GALLERY */}
      <TouchableOpacity
        onPress={
          pickStoryFromGallery
        }
      >
        <Ionicons
          name="images"
          size={36}
          color="white"
        />
      </TouchableOpacity>

     {/* CAPTURE */}
<TouchableOpacity
  onPress={async () => {

    try {

      if (!cameraRef) return;

      const photo =
        await cameraRef.takePictureAsync({
          quality: 0.8,
        });

      if (!photo?.uri) return;

      setStoryPreview({
        uri: photo.uri,
      });

      setCameraVisible(false);

      setTimeout(() => {

        setStoryEditorVisible(true);

      }, 150);

    } catch (error) {

      console.log(error);

    }
  }}
  style={{
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: "white",
    borderWidth: 5,
    borderColor:
      "rgba(255,255,255,0.3)",
  }}
/>

      {/* FLIP */}
     <TouchableOpacity
  onPress={() => {

    setType((current) =>
      current === "back"
        ? "front"
        : "back"
    );

  }}
>
  <Ionicons
    name="camera-reverse"
    size={36}
    color="white"
  />
</TouchableOpacity>

    </View>
  </View>
</Modal>
      

  {/* ======================================================
    STORY EDITOR
====================================================== */}

<Modal
  visible={storyEditorVisible}
  animationType="slide"
>
  <View
    style={{
      flex: 1,
      backgroundColor: "black",
    }}
  >

    {/* STORY PREVIEW */}
  <View pointerEvents="none">

  <Image
  source={{
    uri: storyPreview?.uri,
  }}
    style={{
      width: "100%",
      height: "100%",
      position: "absolute",
    }}
  />

</View>
    {/* TOP BAR */}
    <View
      style={{
        position: "absolute",
        top: 60,
        left: 20,
        right: 20,

        flexDirection: "row",
        justifyContent:
          "space-between",

        alignItems: "center",
      }}
    >

      {/* CLOSE */}
      <TouchableOpacity
       onPress={() => {

  setStoryEditorVisible(false);

  setCameraVisible(false);

  setStoryPreview(null);

  setStoryText("");

}}
      >
        <Ionicons
          name="close"
          size={34}
          color="white"
        />
      </TouchableOpacity>

      {/* SIDE TOOLS */}
      <View>

        {/* TEXT */}
        <TouchableOpacity
          style={{
            marginBottom: 22,
          }}
        >
          <Ionicons
            name="text"
            size={28}
            color="white"
          />
        </TouchableOpacity>

        {/* STICKERS */}
        <TouchableOpacity
          style={{
            marginBottom: 22,
          }}
        >
          <Ionicons
            name="happy"
            size={28}
            color="white"
          />
        </TouchableOpacity>

        {/* MUSIC */}
        <TouchableOpacity
          style={{
            marginBottom: 22,
          }}
        >
          <Ionicons
            name="musical-notes"
            size={28}
            color="white"
          />
        </TouchableOpacity>

        {/* EFFECTS */}
        <TouchableOpacity>
          <Ionicons
            name="sparkles"
            size={28}
            color="white"
          />
        </TouchableOpacity>

      </View>
    </View>

    {/* TAP TO ADD TEXT */}
    <TouchableOpacity
      activeOpacity={1}
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >

      {storyText ? (

        <Text
          style={{
            color: "white",
            fontSize: 34,
            fontWeight: "700",
            textAlign: "center",
            paddingHorizontal: 30,
          }}
        >
          {storyText}
        </Text>

      ) : (

        <Text
          style={{
            color:
              "rgba(255,255,255,0.6)",

            fontSize: 22,
          }}
        >
          Tap to add text
        </Text>

      )}

    </TouchableOpacity>

    {/* HIDDEN TEXT INPUT */}
    <TextInput
      placeholder="Add text..."
      placeholderTextColor="white"
      value={storyText}
      onChangeText={setStoryText}
      style={{
        position: "absolute",
        top: -1000,
      }}
    />

    {/* BOTTOM */}
    <View
      style={{
        position: "absolute",
        bottom: 40,
        left: 20,
        right: 20,

        flexDirection: "row",
        alignItems: "center",
      }}
    >

      {/* CAPTION */}
      <View
        style={{
          flex: 1,

          backgroundColor:
            "rgba(255,255,255,0.15)",

          borderRadius: 30,

          paddingHorizontal: 18,

          paddingVertical: 14,

          marginRight: 14,
        }}
      >

        <TextInput
          placeholder="Add a caption..."
          placeholderTextColor="white"
          value={caption}
          onChangeText={setCaption}
          style={{
            color: "white",
          }}
        />

      </View>

      {/* POST */}
    <TouchableOpacity
  activeOpacity={1}
  style={{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  }}
  onPress={() => {

    Alert.prompt(
      "Story Text",
      "Add text to story",
      (text) => {

        if (text) {
          setStoryText(text);
        }

      }
    );

  }}
>
        <Ionicons
          name="arrow-forward"
          size={28}
          color="white"
        />
      </TouchableOpacity>

    </View>
  </View>
</Modal>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#FFF7FB",
  },

  header: {
    marginTop: 55,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent:
      "space-between",
    alignItems: "center",
  },

  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },

  logo: {
    color: "#EC4899",
    fontSize: 32,
    fontWeight: "900",
  },

  profileButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#FBCFE8",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 16,
  },

  profileLetter: {
    color: "#EC4899",
    fontWeight: "700",
    fontSize: 16,
  },

  storyContainer: {
    marginTop: 24,
    paddingLeft: 16,
    maxHeight: 110,
  },

  storyCard: {
    alignItems: "center",
    marginRight: 14,
  },

  yourStoryWrapper: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: "#EC4899",
    justifyContent: "center",
    alignItems: "center",
  },

  yourStoryInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#FCE7F3",
    justifyContent: "center",
    alignItems: "center",
  },

  plusStory: {
    fontSize: 32,
    color: "#EC4899",
    fontWeight: "700",
  },

  storyName: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: "600",
  },

  storyImage: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: "#EC4899",
  },

  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },

  emptyEmoji: {
    fontSize: 60,
    marginBottom: 18,
  },

  emptyTitle: {
    fontSize: 32,
    fontWeight: "800",
    textAlign: "center",
    color: "#111827",
  },

  emptyText: {
    marginTop: 12,
    textAlign: "center",
    color: "#6B7280",
    fontSize: 16,
  },

  fab: {
    position: "absolute",
    bottom: 100,
    right: 24,
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: "#EC4899",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
  },

  modalBg: {
    flex: 1,
    backgroundColor:
      "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },

  modal: {
    backgroundColor: "white",
    padding: 24,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },

  modalTitle: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 20,
  },

  storyButton: {
    backgroundColor: "#FCE7F3",
    padding: 18,
    borderRadius: 18,
    alignItems: "center",
    marginBottom: 14,
  },

  storyButtonText: {
    color: "#EC4899",
    fontWeight: "700",
  },

  input: {
    backgroundColor: "#F9FAFB",
    borderRadius: 18,
    padding: 18,
    minHeight: 120,
    marginBottom: 16,
  },

  dropdown: {
    backgroundColor: "#F3F4F6",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },

  dropdownMenu: {
    backgroundColor: "#F9FAFB",
    borderRadius: 16,
    marginBottom: 12,
  },

  dropdownItem: {
    padding: 16,
  },

  imageButton: {
    backgroundColor: "#FCE7F3",
    padding: 18,
    borderRadius: 18,
    alignItems: "center",
    marginBottom: 16,
  },

  imageButtonText: {
    color: "#EC4899",
    fontWeight: "700",
  },

  previewImage: {
    width: "100%",
    height: 260,
    borderRadius: 20,
    marginBottom: 18,
  },

  postButton: {
    backgroundColor: "#EC4899",
    padding: 18,
    borderRadius: 18,
    alignItems: "center",
  },

  postButtonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
  },

  post: {
    backgroundColor: "white",
    margin: 16,
    borderRadius: 24,
    padding: 18,
  },

  postUser: {
    fontSize: 18,
    fontWeight: "700",
  },

  postVisibility: {
    marginTop: 4,
    color: "#9CA3AF",
    fontSize: 12,
  },

  postText: {
    marginTop: 14,
    fontSize: 16,
  },

  postImage: {
    width: "100%",
    height: 320,
    borderRadius: 20,
    marginTop: 16,
  },
});