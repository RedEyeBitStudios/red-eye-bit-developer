function loadViewContent(xml_name)
{
    function generateTypeProperties(root)
    {
        $("#content").append($("<h2>").text("Type properties"));
        const list = $("<ul>");
        let element_iterator = root.getElementsByTagName("type_props")[0].firstElementChild;
        while (element_iterator != null)
        {
            const entry = $("<li>").append($("<code>").text(element_iterator.textContent));
            list.append(entry);
            element_iterator = element_iterator.nextElementSibling;
        }
        $("#content").append(list);
    }
    function generateFunctionDesc(func_element)
    {
        const code_element = $("<code>").attr("class", "prettyprint lang-c");
        code_element.append(func_element.getElementsByTagName("signature")[0].textContent);
        $("#content").append($("<pre>").append(code_element));
        $("#content").append(func_element.getElementsByTagName("desc")[0].textContent);
        if (func_element.getElementsByTagName("args").length > 0)
        {
            const args_list = $("<ul>");
            let arg = func_element.getElementsByTagName("args")[0].firstElementChild;
            while (arg != null)
            {
                const entry = $("<li>");
                entry.append($("<code>").text(arg.getAttribute("name")));
                entry.append(" " + arg.textContent);

                args_list.append(entry);
                arg = arg.nextElementSibling;
            }
            $("#content").append(args_list);
        }
    }
    function generateValidationUsages(root)
    {
        $("#content").append($("<h2>").text("Usage validation"));
        const fetched_validation_list = root.getElementsByTagName("validation")[0];
        const validation_list_length = fetched_validation_list.children.length;
        const list = $("<ul>");
        let i = 0;
        while (i < validation_list_length)
        {
            const entry_id = $("<code>").text("VID-" + root.getAttribute("name") + "-" + (i + 1));

            const entry = $("<li>");
            entry.append(entry_id);
            entry.append(" " + fetched_validation_list.children[i].textContent);
            list.append(entry);
            i++;
        }
        $("#content").append(list);
    }
    function generateEnumerationValuesSet(root)
    {
        $("#content").append($("<h2>").text("Set of values"));

        const code = $("<code>").attr("class", "prettyprint lang-c");
        code.text($(root.getElementsByTagName("def")).text());
        $("#content").append($("<pre>").append(code));
        const list = $("<ul>");

        const fetched_values = root.getElementsByTagName("value");
        $(fetched_values).each
        (
            function(id, element)
            {
                const entry = $("<li>");
                const title = $("<code>").text($(element).attr("id"));
                const content = $(element).text();

                entry.append(title);
                entry.append(" " + content);
                list.append(entry);
            }
        )
        $("#content").append(list);

        //console.log($(values));
    }
    function generateCreationSection(root)
    {
        $("#content").append($("<h2>").text("Creation"));
        let element_iterator = root.getElementsByTagName("creation")[0].firstElementChild;
        while (element_iterator != null)
        {
            generateFunctionDesc(element_iterator);
            element_iterator = element_iterator.nextElementSibling;
        }
    }
    const response = fetch("subpages/specs/stable/" + xml_name + ".xml");
    response.then
    (
        function(resp)
        {
            if (resp.status == 200 && resp.ok)
            {
                resp.text().then
                (
                    function(xml_fetched)
                    {
                        const xml_doc = $.parseXML(xml_fetched);
                        const root = xml_doc.firstElementChild;

                        $("#content").append($("<h1>").text(root.getAttribute("type") + " " + root.getAttribute("name")));
                        $("#content").append($("<h2>").text("Purpose"));
                        $("#content").append(root.getElementsByTagName("purpose")[0].textContent);
                        if (root.getAttribute("type") == "class")
                        {
                            generateTypeProperties(root);
                            generateCreationSection(root);
                            $("#content").append($("<h2>").text("Miscellaneous"));
                            let misc_func_element = root.getElementsByTagName("misc")[0].firstElementChild;
                            while (misc_func_element != null)
                            {
                                generateFunctionDesc(misc_func_element);
                                misc_func_element = misc_func_element.nextElementSibling;
                            }
                            generateValidationUsages(root);
                        }
                        else if (root.getAttribute("type") == "enumeration")
                        {
                            generateEnumerationValuesSet(root);
                        }
                        else
                        {
                            alert("XML bad format.");
                        }
                    }
                )
            }
        }
    );
}