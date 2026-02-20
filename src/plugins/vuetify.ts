import Vue from "vue";
import Vuetify from "vuetify/lib/framework";

Vue.use(Vuetify);

export default new Vuetify({
  theme: {
    themes: {
      light: {
        primary: "#DC143C",
        secondary: "#4169E1",
        accent: "#FFD700",
        success: "#228B22",
        error: "#C41E3A",
        info: "#1E90FF",
        warning: "#FF8C00",
      },
    },
  },
});
