/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { useSensorContext } from "../../context/SensorContext";
import { BsMoisture } from "react-icons/bs";
import { IoIosSunny } from "react-icons/io";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import moment from "moment";
import "moment/locale/id";
import "../feeder/feeder.css";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectGroup,
  SelectLabel,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { FaTint } from "react-icons/fa"; // PPM icon
import { GiThermometerScale } from "react-icons/gi"; // Suhu Air (Thermometer)
import { FaFlask } from "react-icons/fa";
import { PiThermometerHot } from "react-icons/pi";
import { FiSearch } from "react-icons/fi";
import { Switch } from "@/components/ui/switch";
import { useLoading } from "../../components/loading/loadingContext";

import ValueSensorFeeder from "@/components/valueFeeder/valueFeeder";

const Dashboard = () => {
  const { sensorData } = useSensorContext(); // Accessing sensor data from context
  const [chartData, setChartData] = useState([]);
  const { setIsLoading } = useLoading();

  const [dataGreenhouse, setDataGreenhouse] = useState([]);
  const [dataThings, setDataThings] = useState([]);

  const [dataSensor, setDataSensor] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [selectedCluster, setSelectedCluster] = useState(null);

  const getLocation = async () => {
    try {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const response = {
        status: "success",
        message: "get greenhouse successful",
        data: [
          {
            id: 1,
            name: "gh1",
            description: null,
            createdAt: "2025-04-15T16:32:52.595Z",
            updatedAt: "2025-04-15T16:32:52.595Z",
            locationId: 1,
          },
        ],
        paging: {
          totalData: 1,
          totalPage: 1,
        },
      };
      setDataSensor(response.data.data);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to map sensor ID to its name
  const getSensorName = (sensorId) => {
    switch (sensorId) {
      case 1:
        return "PPM";
      case 2:
        return "Suhu Air";
      case 3:
        return "PH Air";
      case 4:
        return "Suhu Udara";
      case 5:
        return "Kelembapan Udara";
      case 6:
        return "Intensitas Cahaya";
      default:
        return "Unknown Sensor";
    }
  };

  useEffect(() => {
    const processData = () => {
      const processedData = [];
      const currentTime = moment(); // Waktu saat ini
      const startTime = currentTime.clone().subtract(5, "minutes"); // 5 menit yang lalu

      // Loop melalui data sensor untuk mengelompokkan berdasarkan timestamp
      sensorData.forEach((sensor) => {
        const timestamp = moment(sensor.createdAt); // Timestamp dari sensor
        const timeDiff = currentTime.diff(timestamp, "minutes"); // Menghitung selisih waktu dalam menit

        // Ambil data hanya jika waktu timestamp berada dalam rentang 5 menit terakhir
        if (timestamp.isBetween(startTime, currentTime, null, "[]")) {
          const sensorName = getSensorName(sensor.sensorId); // Dapatkan nama sensor berdasarkan sensorId

          // Cek apakah timestamp sudah ada di processedData
          const sensorIndex = processedData.findIndex(
            (data) => data.timestamp === timestamp.format("YYYY-MM-DD HH:mm")
          );

          // Jika timestamp belum ada, masukkan data baru
          if (sensorIndex === -1) {
            processedData.push({
              timestamp: timestamp.format("YYYY-MM-DD HH:mm"),
              [sensorName]: sensor.value || null,
            });
          } else {
            // Jika sudah ada, update data yang ada
            const updatedData = { ...processedData[sensorIndex] };
            updatedData[sensorName] = sensor.value || null;
            processedData[sensorIndex] = updatedData;
          }
        }
      });

      // Debugging untuk melihat data yang diproses dalam rentang 5 menit terakhir
      console.log("Processed Data within 5 minutes:", processedData);

      // Update chartData dengan data yang telah diproses
      setChartData(processedData);
    };

    // Hanya proses data jika sensorData ada
    if (sensorData.length > 0) {
      processData();
    }
  }, [sensorData]);

  // Function to map sensor ID to its name

  const getGreenhouse = async () => {
    try {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const token = localStorage.getItem("token");
      const response = await ApiServices.get(
        `/greenhouses?page=0&limit=0&locationId=${
          selectedLocation?.id == null || selectedLocation?.id == undefined
            ? 0
            : selectedLocation.id
        }`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setDataGreenhouse(response.data.data);
      setSelectedCluster(null);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const getThings = async () => {
    try {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const response = {
        status: "success",
        message: "get location successful",
        data: [
          {
            id: 1,
            name: "PPM",
            icon: "",
            color: "text-orange-400",
            createdAt: "2025-04-20T14:26:53.452Z",
            updatedAt: "2025-05-05T01:26:01.085Z",
            type: "1",
            isSeperate: false,
            greenhouseId: 1,
            Actuator: [
              {
                id: 3,
                name: "feeder3",
                createdAt: "2025-04-20T14:27:47.372Z",
                updatedAt: "2025-04-20T14:27:47.372Z",
                icon: "",
                color: "",
                isAutomation: false,
                thingsId: 3,
              },
            ],
            Sensor: [
              {
                id: 1,
                name: "Suhu Air",
                icon: null,
                color: "text-orange-400",
                createdAt: "2025-04-20T14:27:20.992Z",
                updatedAt: "2025-05-03T16:49:12.639Z",
                thingsId: 3,
                typeSensorId: 3,
                calibration: "x",
                typeSensor: {
                  id: 3,
                  name: "mg/L",
                },
              },
            ],
          },
          {
            id: 2,
            name: "Suhu Air",
            icon: "",
            color: "text-blue-800",
            createdAt: "2025-04-20T14:21:56.853Z",
            updatedAt: "2025-05-05T01:25:55.706Z",
            type: "1",
            isSeperate: false,
            greenhouseId: 1,
            Actuator: [
              {
                id: 2,
                name: "feeder2",
                createdAt: "2025-04-20T14:27:42.414Z",
                updatedAt: "2025-04-20T14:27:42.414Z",
                icon: "",
                color: "",
                isAutomation: false,
                thingsId: 2,
              },
            ],
            Sensor: [
              {
                id: 2,
                name: "Water Level",
                icon: null,
                color: "text-blue-800",
                createdAt: "2025-04-20T14:22:54.614Z",
                updatedAt: "2025-05-03T16:47:52.500Z",
                thingsId: 2,
                typeSensorId: 3,
                calibration: "x",
                typeSensor: {
                  id: 2,
                  name: "°C",
                },
              },
            ],
          },
          {
            id: 3,
            name: "PH Air",
            icon: "",
            color: "text-blue-500",
            createdAt: "2025-04-15T16:36:05.066Z",
            updatedAt: "2025-05-05T01:26:00.332Z",
            type: "1",
            isSeperate: false,
            greenhouseId: 1,
            Actuator: [
              {
                id: 1,
                name: "feeder1",
                createdAt: "2025-04-16T01:53:54.718Z",
                updatedAt: "2025-04-16T01:53:54.718Z",
                icon: "",
                color: "",
                isAutomation: false,
                thingsId: 1,
              },
            ],
            Sensor: [
              {
                id: 3,
                name: "Wind Direction",
                icon: null,
                color: "text-blue-500",
                createdAt: "2025-04-15T16:44:36.415Z",
                updatedAt: "2025-04-15T16:45:08.852Z",
                thingsId: 1,
                typeSensorId: 2,
                calibration: "x",
                typeSensor: {
                  id: 2,
                  name: "pH",
                },
              },
            ],
          },
          {
            id: 4,
            name: "Suhu Udara",
            icon: "",
            color: "text-green-700",
            createdAt: "2025-04-15T16:36:05.066Z",
            updatedAt: "2025-05-05T01:26:00.332Z",
            type: "1",
            isSeperate: false,
            greenhouseId: 1,
            Actuator: [
              {
                id: 1,
                name: "feeder1",
                createdAt: "2025-04-16T01:53:54.718Z",
                updatedAt: "2025-04-16T01:53:54.718Z",
                icon: "",
                color: "",
                isAutomation: false,
                thingsId: 1,
              },
            ],
            Sensor: [
              {
                id: 4,
                name: "Wind Direction",
                icon: null,
                color: "text-blue-500",
                createdAt: "2025-04-15T16:44:36.415Z",
                updatedAt: "2025-04-15T16:45:08.852Z",
                thingsId: 1,
                typeSensorId: 3,
                calibration: "x",
                typeSensor: {
                  id: 2,
                  name: "°C",
                },
              },
            ],
          },
          {
            id: 5,
            name: "Kelembapan Udara",
            icon: "",
            color: "text-emerald-400",
            createdAt: "2025-04-15T16:36:05.066Z",
            updatedAt: "2025-05-05T01:26:00.332Z",
            type: "1",
            isSeperate: false,
            greenhouseId: 1,
            Actuator: [
              {
                id: 1,
                name: "feeder1",
                createdAt: "2025-04-16T01:53:54.718Z",
                updatedAt: "2025-04-16T01:53:54.718Z",
                icon: "",
                color: "",
                isAutomation: false,
                thingsId: 1,
              },
            ],
            Sensor: [
              {
                id: 5,
                name: "Kelembapan Udara",
                icon: null,
                color: "text-blue-500",
                createdAt: "2025-04-15T16:44:36.415Z",
                updatedAt: "2025-04-15T16:45:08.852Z",
                thingsId: 1,
                typeSensorId: 1,
                calibration: "x",
                typeSensor: {
                  id: 2,
                  name: "%",
                },
              },
            ],
          },
          {
            id: 6,
            name: "Intensitas Cahaya",
            icon: "",
            color: "text-yellow-700",
            createdAt: "2025-04-15T16:36:05.066Z",
            updatedAt: "2025-05-05T01:26:00.332Z",
            type: "1",
            isSeperate: false,
            greenhouseId: 1,
            Actuator: [
              {
                id: 1,
                name: "feeder1",
                createdAt: "2025-04-16T01:53:54.718Z",
                updatedAt: "2025-04-16T01:53:54.718Z",
                icon: "",
                color: "",
                isAutomation: false,
                thingsId: 1,
              },
            ],
            Sensor: [
              {
                id: 6,
                name: "Intensitas Cahaya",
                icon: null,
                color: "text-blue-500",
                createdAt: "2025-04-15T16:44:36.415Z",
                updatedAt: "2025-04-15T16:45:08.852Z",
                thingsId: 1,
                typeSensorId: 3,
                calibration: "x",
                typeSensor: {
                  id: 2,
                  name: "Lux",
                },
              },
            ],
          },
        ],
        paging: {
          totalData: 5,
          totalPage: 1,
        },
      };
      setDataThings(response.data);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (selectedLocation) {
      setDataGreenhouse([]);
      getGreenhouse();
    }
  }, [selectedLocation]);

  useEffect(() => {
    getThings();
  }, [selectedCluster, search]);

  useEffect(() => {
    getLocation();
  }, []);

  const handleLocationChange = (value) => {
    const selected = dataLocation.find((item) => item.id === value);
    setSelectedLocation(selected);
  };

  const handleClusterChange = (value) => {
    console.log("Selected Value:", value); // Debugging untuk melihat nilai yang dipilih
    setSelectedCluster(value); // Update selectedCluster
  };



  return (
    <div className="w-full h-full bg-[background-color:var(--color-secondary)] overflow-y-auto">
      <div className="w-full h-full flex-col px-10 flex justify-start items-start ">
        <div className="w-full h-full mb-5 ">
          <div className="w-full py-2 gap-y-2 flex md:flex-row flex-col justify-between">
            <div className="bg-white rounded-md px-3 py-3 w-full flex md:flex-row flex-col gap-x-2">
              <div className="w-full">
                <div className="relative">
                  <Select>
                    <SelectTrigger className="w-full  ">
                      <SelectValue placeholder="Select a Greenhouse" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Greenhouse</SelectLabel>
                        <SelectItem value="greenhouse1">
                          Greenhouse 1
                        </SelectItem>
                        <SelectItem value="greenhouse2">
                          Greenhouse 2
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className={" w-full"}>
                <div className="relative">
                  <Input
                    className={"search pl-10"}
                    placeholder="Search..."
                    onChange={(e) => {
                      handleSearch(e.target.value);
                    }}
                  />
                  <FiSearch className="absolute top-1/2 left-2 transform -translate-y-1/2 text-gray-500" />
                </div>
              </div>
            </div>
          </div>
          <div className="py-2">
            <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 w-full justify-center sm:justify-start md:justify-start gap-10">
              {dataThings?.length === 0 ? (
                <div className="w-full flex justify-center">No Data</div>
              ) : (
                dataThings
                  ?.filter((item) => {
                    console.log(item.color);
                    if (!search) return item?.type === "1";
                    return (
                      item?.name.toLowerCase().includes(search.toLowerCase()) ||
                      item?.name.toLowerCase().includes(search.toLowerCase())
                    );
                  })
                  .filter((item) => item?.type == "1")
                  .map((item, index) => (
                    <div
                      key={`${item?.id}`}
                      className={`border-l-4 border-l-emerald-300 bg-white backdrop-blur px-5 w-full justify-center gap-y-1 items-center rounded-sm py-1 shadow-gray-300 shadow`}
                    >
                      <div className="w-full flex flex-row justify-between items-center mt-2 mb-2">
                        <p
                          className={`text-3xl text-start ${item?.color} font-medium`}
                        >
                          {item?.name}
                        </p>
                        {item?.name === "PPM" && (
                          <FaTint size={35} className={`${item?.color}`} />
                        )}
                        {item?.name === "Suhu Air" && (
                          <GiThermometerScale
                            size={35}
                            className={`${item?.color}`}
                          />
                        )}
                        {item?.name === "PH Air" && (
                          <FaFlask size={35} className={`${item?.color}`} />
                        )}
                        {item?.name === "Suhu Udara" && (
                          <PiThermometerHot
                            size={35}
                            className={`${item?.color}`}
                          />
                        )}
                        {item?.name === "Kelembapan Udara" && (
                          <BsMoisture size={35} className={` ${item?.color}`} />
                        )}
                        {item?.name === "Intensitas Cahaya" && (
                          <IoIosSunny size={35} className={` ${item?.color}`} />
                        )}
                      </div>
                      <ValueSensorFeeder
                        id={item?.Sensor[0]?.id}
                        typeSensor={item?.Sensor[0]?.typeSensorId}
                        typeSensorDetail={item?.Sensor[0]?.typeSensor?.name}
                        thingsId={item?.Sensor[0]?.thingsId}
                        updateAt={item?.Sensor[0]?.updatedAt}
                      />
                    </div>
                  ))
              )}
            </div>
          </div>
          <div className="w-full  overflow-x-auto">
            <div className=" w-full h-full flex-col py-2 flex justify-start items-start">
              <div className="w-full h-full mb-5 overflow-y-auto bg-white">
                <div className="w-full py-2 gap-y-2 flex md:flex-row flex-col justify-between">
                  <h1 className="text-3xl text-green-600 border-green-300 border-b-2  font-normal bg-clip-text  ml-5 py-1">
                    Environtment Data Trends
                  </h1>
                </div>
                <div className="p-5">
                  {chartData.length === 0 ? (
                    <div>No Data to Display</div>
                  ) : (
                    <ResponsiveContainer width="100%" height={400}>
                      <AreaChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="timestamp" />
                        <YAxis />
                        <Tooltip />
                        <Legend className="py-2"/>

                        <defs>
                          <linearGradient
                            id="gradient1"
                            x1="0%"
                            y1="0%"
                            x2="0%"
                            y2="100%"
                          >
                            <stop
                              offset="0%"
                              stopColor="#ff8904"
                              stopOpacity={0.8}
                            />
                            <stop
                              offset="100%"
                              stopColor="#ff8904"
                              stopOpacity={0}
                            />
                          </linearGradient>
                          <linearGradient
                            id="gradient2"
                            x1="0%"
                            y1="0%"
                            x2="0%"
                            y2="100%"
                          >
                            <stop
                              offset="0%"
                              stopColor="#193cb8"
                              stopOpacity={0.8}
                            />
                            <stop
                              offset="100%"
                              stopColor="#193cb8"
                              stopOpacity={0}
                            />
                          </linearGradient>
                          <linearGradient
                            id="gradient3"
                            x1="0%"
                            y1="0%"
                            x2="0%"
                            y2="100%"
                          >
                            <stop
                              offset="0%"
                              stopColor="#2b7fff"
                              stopOpacity={0.8}
                            />
                            <stop
                              offset="100%"
                              stopColor="#2b7fff"
                              stopOpacity={0}
                            />
                          </linearGradient>
                          <linearGradient
                            id="gradient4"
                            x1="0%"
                            y1="0%"
                            x2="0%"
                            y2="100%"
                          >
                            <stop
                              offset="0%"
                              stopColor="#008236"
                              stopOpacity={0.8}
                            />
                            <stop
                              offset="100%"
                              stopColor="#008236"
                              stopOpacity={0}
                            />
                          </linearGradient>
                          <linearGradient
                            id="gradient5"
                            x1="0%"
                            y1="0%"
                            x2="0%"
                            y2="100%"
                          >
                            <stop
                              offset="0%"
                              stopColor="#00d492"
                              stopOpacity={0.8}
                            />
                            <stop
                              offset="100%"
                              stopColor="#00d492"
                              stopOpacity={0}
                            />
                          </linearGradient>
                          <linearGradient
                            id="gradient6"
                            x1="0%"
                            y1="0%"
                            x2="0%"
                            y2="100%"
                          >
                            <stop
                              offset="0%"
                              stopColor="#a65f00"
                              stopOpacity={0.8}
                            />
                            <stop
                              offset="100%"
                              stopColor="#a65f00"
                              stopOpacity={0}
                            />
                          </linearGradient>
                        </defs>

                        {/* Area untuk PPM dengan gradient */}
                        {chartData.length > 0 && chartData[0]?.PPM && (
                          <Area
                            type="monotone"
                            dataKey="PPM"
                            stroke="#ff8904"
                            fill="url(#gradient1)" // Apply gradient to the area
                            fillOpacity={0.3}
                          />
                        )}

                        {/* Area untuk Suhu Air dengan gradient */}
                        {chartData.length > 0 && chartData[0]?.["Suhu Air"] && (
                          <Area
                            type="monotone"
                            dataKey="Suhu Air"
                            stroke="#193cb8"
                            fill="url(#gradient2)" // Apply gradient to the area
                            fillOpacity={0.3}
                          />
                        )}

                        {/* Area untuk PH Air dengan gradient */}
                        {chartData.length > 0 && chartData[0]?.["PH Air"] && (
                          <Area
                            type="monotone"
                            dataKey="PH Air"
                            stroke="#2b7fff"
                            fill="url(#gradient3)" // Apply gradient to the area
                            fillOpacity={0.3}
                          />
                        )}

                        {chartData.length > 0 &&
                          chartData[0]?.["Suhu Udara"] && (
                            <Area
                              type="monotone"
                              dataKey="Suhu Udara"
                              stroke="#008236"
                              fill="url(#gradient4)" // Apply gradient to the area
                              fillOpacity={0.3}
                            />
                          )}
                        {chartData.length > 0 &&
                          chartData[0]?.["Kelembapan Udara"] && (
                            <Area
                              type="monotone"
                              dataKey="Kelembapan Udara"
                              stroke="#00d492"
                              fill="url(#gradient5)" // Apply gradient to the area
                              fillOpacity={0.3}
                            />
                          )}
                        {chartData.length > 0 &&
                          chartData[0]?.["Intensitas Cahaya"] && (
                            <Area
                              type="monotone"
                              dataKey="Intensitas Cahaya"
                              stroke="#a65f00"
                              fill="url(#gradient6)" // Apply gradient to the area
                              fillOpacity={0.3}
                            />
                          )}
                      </AreaChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
